import { BaseApiService, PaginatedResponse } from '../api.service';
import { apiClient } from '@/lib/api-client';

// Mock axios
jest.mock('@/lib/api-client');

interface TestResource {
    id: string;
    name: string;
    value: number;
}

describe('BaseApiService', () => {
    let service: BaseApiService<TestResource>;
    const mockApiClient = apiClient as jest.Mocked<typeof apiClient>;

    beforeEach(() => {
        service = new BaseApiService<TestResource>('/test', false);
        jest.clearAllMocks();
    });

    describe('get', () => {
        it('should fetch a single resource by id', async () => {
            const mockData: TestResource = { id: '1', name: 'Test', value: 100 };
            mockApiClient.get.mockResolvedValue(mockData);

            const result = await service.get('1');

            expect(mockApiClient.get).toHaveBeenCalledWith('/test/1', undefined);
            expect(result).toEqual(mockData);
        });

        it('should handle errors when fetching resource', async () => {
            mockApiClient.get.mockRejectedValue(new Error('Not found'));

            await expect(service.get('invalid')).rejects.toThrow('Not found');
        });
    });

    describe('getAll', () => {
        it('should fetch all resources', async () => {
            const mockData: TestResource[] = [
                { id: '1', name: 'Test 1', value: 100 },
                { id: '2', name: 'Test 2', value: 200 },
            ];
            mockApiClient.get.mockResolvedValue(mockData);

            const result = await service.getAll();

            expect(mockApiClient.get).toHaveBeenCalledWith('/test', undefined);
            expect(result).toEqual(mockData);
        });

        it('should fetch resources with pagination params', async () => {
            const mockData: TestResource[] = [{ id: '1', name: 'Test', value: 100 }];
            mockApiClient.get.mockResolvedValue(mockData);

            await service.getAll({ page: 2, limit: 10 });

            expect(mockApiClient.get).toHaveBeenCalledWith('/test?page=2&limit=10', undefined);
        });

        it('should fetch resources with filters', async () => {
            const mockData: TestResource[] = [];
            mockApiClient.get.mockResolvedValue(mockData);

            await service.getAll({
                filters: {
                    category: 'electronics',
                    inStock: true,
                },
            });

            expect(mockApiClient.get).toHaveBeenCalledWith(
                '/test?category=electronics&inStock=true',
                undefined
            );
        });

        it('should fetch resources with sort params', async () => {
            const mockData: TestResource[] = [];
            mockApiClient.get.mockResolvedValue(mockData);

            await service.getAll({
                sortBy: 'name',
                sortOrder: 'desc',
            });

            expect(mockApiClient.get).toHaveBeenCalledWith(
                '/test?sortBy=name&sortOrder=desc',
                undefined
            );
        });
    });

    describe('getPaginated', () => {
        it('should fetch paginated resources', async () => {
            const mockResponse: PaginatedResponse<TestResource> = {
                data: [{ id: '1', name: 'Test', value: 100 }],
                pagination: {
                    page: 1,
                    limit: 10,
                    total: 1,
                    totalPages: 1,
                    hasNext: false,
                    hasPrev: false,
                },
            };
            mockApiClient.get.mockResolvedValue(mockResponse);

            const result = await service.getPaginated({ page: 1, limit: 10 });

            expect(result.data).toHaveLength(1);
            expect(result.pagination.page).toBe(1);
            expect(result.pagination.hasNext).toBe(false);
        });
    });

    describe('create', () => {
        it('should create a new resource', async () => {
            const newData: Partial<TestResource> = { name: 'New Test', value: 150 };
            const mockResponse = {
                success: true,
                data: { id: '3', ...newData } as TestResource,
            };
            mockApiClient.post.mockResolvedValue(mockResponse);

            const result = await service.create(newData);

            expect(mockApiClient.post).toHaveBeenCalledWith('/test', newData, undefined);
            expect(result.id).toBe('3');
            expect(result.name).toBe('New Test');
        });
    });

    describe('update', () => {
        it('should update an existing resource', async () => {
            const updateData: Partial<TestResource> = { name: 'Updated Test' };
            const mockResponse = {
                success: true,
                data: { id: '1', name: 'Updated Test', value: 100 } as TestResource,
            };
            mockApiClient.put.mockResolvedValue(mockResponse);

            const result = await service.update('1', updateData);

            expect(mockApiClient.put).toHaveBeenCalledWith('/test/1', updateData, undefined);
            expect(result.name).toBe('Updated Test');
        });
    });

    describe('delete', () => {
        it('should delete a resource', async () => {
            mockApiClient.delete.mockResolvedValue(undefined);

            await service.delete('1');

            expect(mockApiClient.delete).toHaveBeenCalledWith('/test/1', undefined);
        });
    });

    describe('search', () => {
        it('should search resources', async () => {
            const mockData: TestResource[] = [{ id: '1', name: 'Test Match', value: 100 }];
            mockApiClient.get.mockResolvedValue(mockData);

            const result = await service.search('Test');

            expect(mockApiClient.get).toHaveBeenCalledWith('/test/search?search=Test', undefined);
            expect(result).toEqual(mockData);
        });
    });

    describe('count', () => {
        it('should count resources', async () => {
            mockApiClient.get.mockResolvedValue({ count: 42 });

            const result = await service.count();

            expect(mockApiClient.get).toHaveBeenCalledWith('/test/count', undefined);
            expect(result).toBe(42);
        });
    });

    describe('exists', () => {
        it('should return true if resource exists', async () => {
            mockApiClient.get.mockResolvedValue({ id: '1', name: 'Test', value: 100 });

            const result = await service.exists('1');

            expect(result).toBe(true);
        });

        it('should return false if resource does not exist', async () => {
            mockApiClient.get.mockRejectedValue(new Error('Not found'));

            const result = await service.exists('invalid');

            expect(result).toBe(false);
        });
    });

    describe('withRetry', () => {
        it('should retry on retryable errors', async () => {
            const error = { status: 500 };
            mockApiClient.get
                .mockRejectedValueOnce(error)
                .mockRejectedValueOnce(error)
                .mockResolvedValueOnce({ id: '1', name: 'Test', value: 100 });

            const result = await service.withRetry(
                () => service.get('1'),
                { maxRetries: 3, retryDelay: 10 }
            );

            expect(mockApiClient.get).toHaveBeenCalledTimes(3);
            expect(result).toBeDefined();
        });

        it('should not retry on non-retryable errors', async () => {
            const error = { status: 404 };
            mockApiClient.get.mockRejectedValue(error);

            await expect(
                service.withRetry(() => service.get('invalid'), { maxRetries: 3 })
            ).rejects.toEqual(error);

            expect(mockApiClient.get).toHaveBeenCalledTimes(1);
        });

        it('should throw after max retries', async () => {
            const error = { status: 500 };
            mockApiClient.get.mockRejectedValue(error);

            await expect(
                service.withRetry(() => service.get('1'), { maxRetries: 2, retryDelay: 10 })
            ).rejects.toEqual(error);

            expect(mockApiClient.get).toHaveBeenCalledTimes(3); // Initial + 2 retries
        });
    });

    describe('cache', () => {
        beforeEach(() => {
            service = new BaseApiService<TestResource>('/test', true, 100); // Cache enabled, 100ms TTL
        });

        it('should cache getAll results', async () => {
            const mockData: TestResource[] = [{ id: '1', name: 'Test', value: 100 }];
            mockApiClient.get.mockResolvedValue(mockData);

            await service.getAll();
            await service.getAll();

            expect(mockApiClient.get).toHaveBeenCalledTimes(1); // Should use cache on 2nd call
        });

        it('should invalidate cache after create', async () => {
            const mockData: TestResource[] = [{ id: '1', name: 'Test', value: 100 }];
            mockApiClient.get.mockResolvedValue(mockData);

            // First call - fetches from API
            await service.getAll();
            expect(mockApiClient.get).toHaveBeenCalledTimes(1);

            // Second call - should use cache
            await service.getAll();
            expect(mockApiClient.get).toHaveBeenCalledTimes(1); // Still 1, from cache

            const newData: Partial<TestResource> = { name: 'New', value: 200 };
            const mockResponse = {
                success: true,
                data: { id: '2', ...newData } as TestResource,
            };
            mockApiClient.post.mockResolvedValue(mockResponse);

            await service.create(newData);

            mockApiClient.get.mockResolvedValue([...mockData, mockResponse.data]);
            // Third call - cache invalidated, fetches from API again
            await service.getAll();

            expect(mockApiClient.get).toHaveBeenCalledTimes(2); // Cache invalidated
        });
    });
});

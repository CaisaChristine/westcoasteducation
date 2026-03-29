export interface IHttpClient<C> {
    listAll(): Promise<C>;
    find(id: number | string): Promise<C>;
    add(data: C): Promise<C>;
}
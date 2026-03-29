import { settings } from "../config/env.js";
export default class HttpClient {
    // _url = "https://westcoasteducation-8db3.restdb.io/rest/";
    _url;
    constructor(resource) {
        this._url = settings.BASE_URL + resource;
    }
    async add(data) {
        return await this.save(data);
    }
    async find(id) {
        return await this.getData(`${this._url}/${id}`);
    }
    async listAll() {
        return await this.getData(this._url);
    }
    async getData(url) {
        try {
            const response = await fetch(url, {
                method: "GET",
                headers: {
                    "content-type": "application/json",
                    "x-apikey": settings.API_KEY,
                    "cache-control": "no-cache"
                }
            });
            if (response.ok) {
                const result = await response.json();
                let data;
                if (Array.isArray(result)) {
                    data = result.map(course => {
                        return {
                            ...course,
                            id: course._id
                        };
                    });
                    data.map(c => {
                        delete c._id;
                        return c;
                    });
                    return data;
                }
                else {
                    data = { ...result, id: result._id };
                    delete data._id;
                }
                return result;
            }
            else {
                throw new Error(`${response.status} ${response.statusText}`);
            }
        }
        catch (error) {
            throw error;
        }
    }
    async save(data) {
        const response = await fetch(this._url, {
            method: "POST",
            headers: {
                "content-type": "application/json",
                "x-apikey": settings.API_KEY,
            },
            body: JSON.stringify(data)
        });
        if (response.ok) {
            return await response.json();
        }
        else {
            throw new Error(response.statusText);
        }
    }
}
//# sourceMappingURL=HttpClient.js.map
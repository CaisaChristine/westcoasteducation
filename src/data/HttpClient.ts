import { settings } from "../config/env.js";
import { IHttpClient } from "../interfaces/IHttpClient";
import { CourseResponseType } from "./response-types.js";

export default class HttpClient<C> implements IHttpClient<C> {
   // _url = "https://westcoasteducation-8db3.restdb.io/rest/";
   private _url: string;

constructor(resource: string) {
    this._url = settings.BASE_URL + resource;
}

async add(data: C) {
    return await this.save(data);
}

async find(id: number | string): Promise<C> {
    return await this.getData(`${this._url}/${id}`);
}

async listAll(): Promise<C> {
    return await this.getData(this._url);
}

private async getData(url:string): Promise<C> {
    try {
        const response = await fetch(url, {
            method: "GET",
            headers:{
                "content-type": "application/json",
                "x-apikey": settings.API_KEY,
                "cache-control": "no-cache"
            }
        })

    if(response.ok) {
        const result = await response.json() as CourseResponseType[] | CourseResponseType;        
        let data;

        if(Array.isArray(result)) {
            data = result.map(course => {
                return {
                    ...course,
                    id: course._id
                }
            })
            data.map(c => {
                delete c._id;
                return c;
            })
            return data as C;
        } else {
            data = { ...result, id: result._id }
            delete data._id;
        }

        return result as C;
    } else {
        throw new Error(`${response.status} ${response.statusText}`)
    }
    } catch (error) {
        throw error;
    }
}

private async save(data: C): Promise<C> {
    const response = await fetch(this._url, {
        method: "POST",
        headers: {
            "content-type": "application/json",
            "x-apikey": settings.API_KEY,
        },
        body: JSON.stringify(data)
    });

    if(response.ok) {
        return await response.json() as C;
    } else {
        throw new Error(response.statusText);
    }
}
}
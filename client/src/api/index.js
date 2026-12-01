import { site_url } from './constants';
import axios from 'axios';
import FileDownload from 'js-file-download';

export const api = {
    auth: (url, body) => {
        return fetch(`${site_url + url}`, {
            method: 'POST',
            headers: { Accept: 'application/json', 'Content-Type': 'application/json' },
            body: body,
        });
    },
    post: (url, body = {}, token = "") => {
        return fetch(`${site_url + url}`, {
            method: 'POST',
            headers: {
                'Accept': 'application/json',
                'Content-Type': 'application/json',
                'Authorization': `Bearer ${token}`
            },
            body: body,
        });
    },
    get: (url, token = "") => {
        return fetch(`${site_url + url}`, {
            method: 'GET',
            headers: {
                'Accept': 'application/json',
                'Content-Type': 'application/json',
                'Authorization': `Bearer ${token}`
            }
        });
    },
    put: (mod, action, video, headers) => {
        const bodyFormData = new FormData();
        bodyFormData.append("media", {
            name: video.filename,
            type: video.type,
            uri: video.path
        });

        return fetch(`${site_url + mod + action}`, {
            method: 'PUT',
            headers: headers,
            body: bodyFormData
        });
    },
    upload: (url, body = {}, token = "") => {
        return fetch(`${site_url + url}`, {
            method: 'POST',
            body: body,
            headers: {
                'Authorization': `Bearer ${token}`
            },
        });
    },
    download1: (url, token = "", filename = "download.png") => {
        return fetch(`${site_url + url}`, {
            method: 'GET',
            headers: {
                'Authorization': `Bearer ${token}`
            },
            responseType: 'blob'
        }).then((res) => {
            console.log(res);
            FileDownload(res.data, `./download/${filename}`);
        });
    },
    download: (url, token = "", filename = "download.png") => {
        return axios({
                    url: `${site_url + url}`,
                    method: 'GET',
                    headers: {
                        'Authorization': `Bearer ${token}`
                    },
                    responseType: 'blob'
                });
    },
}


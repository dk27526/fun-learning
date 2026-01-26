import { getDeviceId } from "@/services/DeviceService";
import LocalStorage from "@/utils/LocalStorage";
import * as Crypto from 'expo-crypto';

const simpleHash = async (str: string): Promise<string> => {
  try {
    if (Crypto && Crypto.digestStringAsync) {
      const hash = await Crypto.digestStringAsync(
        Crypto.CryptoDigestAlgorithm.SHA256,
        str,
        { encoding: Crypto.CryptoEncoding.HEX }
      );
      return hash;
    }
    if (typeof crypto !== 'undefined' && crypto.subtle) {
      const encoder = new TextEncoder();
      const data = encoder.encode(str);
      const hashBuffer = await crypto.subtle.digest('SHA-256', data);
      const hashArray = Array.from(new Uint8Array(hashBuffer));
      const hash = hashArray.map(b => b.toString(16).padStart(2, '0')).join('');
      return hash;
    }
  } catch (error) {
  }
  let hash = 0;
  for (let i = 0; i < str.length; i++) {
    const char = str.charCodeAt(i);
    hash = ((hash << 5) - hash) + char;
    hash = hash & hash;
  }
  const fallbackHash = Math.abs(hash).toString(16);
  return fallbackHash;
};

class RequestHelper {
  _token = "";
  _secretKey = "kidsnsn02kd0168*#&";
  _enableSignature = true;

  setSecretKey = (key: string) => {
    this._secretKey = key;
  };

  setSignatureEnabled = (enabled: boolean) => {
    this._enableSignature = enabled;
  };

  setToken = (t: string) => {
    this._token = t;
    if (typeof window === "undefined") return;
    LocalStorage.setItem("token", t);
  };
  getToken = async () => {
    if (this._token) return this._token;
    const fromSaved = await LocalStorage.getItem("token");
    if (fromSaved) {
      this._token = fromSaved;
      return fromSaved;
    }
    return "";
  };

  host = "https://kids.nsn-vn.top";

  setHost = (h: string) => {
    this.host = h;
  };
  h = (path = "") => {
    let url = this.host + path;
    if (this.host.endsWith("/") && path.startsWith("/")) {
      url = url.replace("//", "/");
    }
    return url;
  };

  generateSignature = async (
    data: any
  ): Promise<string> => {
    const timestamp = Date.now().toString();
    const allData: { [key: string]: any } = {
      ...data,
      timestamp,
    };

    const sortedKeys = Object.keys(allData).sort();
    const signatureString = sortedKeys
      .map(key => `${key}=${allData[key]}`)
      .join('&');

    const stringToHash = `${signatureString}&secret=${this._secretKey}`;

    const signature = await simpleHash(stringToHash);

    return `${signature}:${timestamp}`;
  };

  makeHeader = async (
    method: "GET" | "POST" | "PUT" | "PATCH" | "DELETE",
    data?: any,
    isUpload = false,
    isMultipart = false
  ) => {
    let token = await this.getToken();
    let headers = new Headers({
      Accept: "application/json, text/plain, */*",
    });
    if (token) headers.set("Authorization", token);
    if (getDeviceId()) headers.set("X-Device-Id", getDeviceId());
    
    // Set appropriate Content-Type based on request type
    if (isMultipart) {
      // For multipart requests, DON'T set Content-Type manually
      // Let fetch/browser set it automatically with the correct boundary
    } else {
      if (method === "POST" || method === "PUT")
        headers.set("Content-Type", "application/json");
      if (isUpload) {
        headers.set("Content-Type", "application/json");
      }
    }

    if (this._enableSignature) {
      const signature = await this.generateSignature(data);
      headers.set("X-Signature", signature);
    }
    return headers;
  };
  querify = (url: string, queryObject?: { [key: string]: any }) => {
    let newUrl = url;
    if (!queryObject) return newUrl;
    let queryString = "";
    for (let key in queryObject) {
      queryString += queryString.length > 0 ? "&" : "";
      queryString += `${key}=${queryObject[key]}`;
    }
    newUrl += "?" + queryString;
    return newUrl;
  };

  returnFetchResponse = async (
    response: Response
  ): Promise<{ headers: Headers; data: any }> => {
    console.log("response.headers", response.headers.get("content-type"));
    if (response.headers.get("content-type") === "application/pdf") {
      const blob = await response.blob();
      return {
        headers: response.headers,
        data: blob,
      };
    }
    let data = await response.text();
    try {
      data = JSON.parse(data);
    } catch (_) { }
    return {
      headers: response.headers,
      data: data,
    };
  };

  get = async (URL: string, queryObject?: { [key: string]: any }) => {
    const urlWithQuery = this.querify(this.h(URL), queryObject);
    const res = await fetch(urlWithQuery, {
      method: "GET",
      headers: await this.makeHeader("GET", queryObject),
    });
    return await this.returnFetchResponse(res);
  };

  post = async (URL: string, bodyObject?: any) => {
    const res = await fetch(this.h(URL), {
      method: "POST",
      headers: await this.makeHeader("POST", bodyObject),
      body: JSON.stringify(bodyObject || {}),
    });
    return await this.returnFetchResponse(res);
  };

  put = async (URL: string, bodyObject?: any) => {
    const res = await fetch(this.h(URL), {
      method: "PUT",
      headers: await this.makeHeader("POST", bodyObject),
      body: JSON.stringify(bodyObject || {}),
    });
    return await this.returnFetchResponse(res);
  };

  delete = async (URL: string, queryObject?: { [key: string]: any }) => {
    const urlWithQuery = this.querify(this.h(URL), queryObject);
    const res = await fetch(urlWithQuery, {
      method: "DELETE",
      headers: await this.makeHeader("GET", queryObject),
    });
    return await this.returnFetchResponse(res);
  };

  call = async (
    URL: string,
    method: string,
    params?: { [key: string]: any },
    query?: { [key: string]: any },
    body = {}
  ) => {
    let url = this.h(URL);
    if (query) url = this.querify(url, query);
    if (params) {
      for (let key in params) {
        url = url.replace(":" + key, params[key]);
      }
    }
    const res = await fetch(url, {
      method: method.toUpperCase(),
      headers: await this.makeHeader(
        ["GET", "DELETE"].includes(method.toUpperCase()) ? "GET" : "POST",
        params || query || body,
      ),
      body: ["GET", "DELETE"].includes(method.toUpperCase())
        ? undefined
        : JSON.stringify(body),
    });
    return await this.returnFetchResponse(res);
  };

  postMultipart = async (URL: string, formData: FormData) => {
    // For multipart requests, use empty data (timestamp-only signature)
    const dataForSignature = {};
    const headers = await this.makeHeader("POST", dataForSignature, false, true);
    
    const res = await fetch(this.h(URL), {
      method: "POST",
      headers: headers,
      body: formData,
    });
    return await this.returnFetchResponse(res);
  };
}

export default new RequestHelper();

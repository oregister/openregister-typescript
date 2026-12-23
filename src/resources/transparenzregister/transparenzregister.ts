// File generated from our OpenAPI spec by Stainless. See CONTRIBUTING.md for details.

import { APIResource } from '../../core/resource';
import * as ExtractAPI from './extract';
import {
  Extract,
  ExtractCreateV1Params,
  ExtractCreateV1Response,
  TransparenzregisterDocument,
  TransparenzregisterExtract,
  TransparenzregisterGroup,
  TransparenzregisterReport,
  TransparenzregisterStatusFlags,
  TransparenzregisterUbo,
  TransparenzregisterUboInterest,
  TransparenzregisterUboNaturalPerson,
  TransparenzregisterValidity,
  TransparenzregisterValidityPoint,
} from './extract';
import { APIPromise } from '../../core/api-promise';
import { buildHeaders } from '../../internal/headers';
import { RequestOptions } from '../../internal/request-options';
import { path } from '../../internal/utils/path';

export class Transparenzregister extends APIResource {
  extract: ExtractAPI.Extract = new ExtractAPI.Extract(this._client);

  /**
   * Delete Transparenzregister credentials
   */
  deleteCredentialsV1(name: string, options?: RequestOptions): APIPromise<void> {
    return this._client.delete(path`/v1/transparenzregister/credentials/${name}`, {
      ...options,
      headers: buildHeaders([{ Accept: '*/*' }, options?.headers]),
    });
  }

  /**
   * List Transparenzregister credentials
   */
  listCredentialsV1(options?: RequestOptions): APIPromise<TransparenzregisterListCredentialsV1Response> {
    return this._client.get('/v1/transparenzregister/credentials', options);
  }

  /**
   * Store Transparenzregister credentials
   */
  setCredentialsV1(
    body: TransparenzregisterSetCredentialsV1Params,
    options?: RequestOptions,
  ): APIPromise<void> {
    return this._client.post('/v1/transparenzregister/credentials', {
      body,
      ...options,
      headers: buildHeaders([{ Accept: '*/*' }, options?.headers]),
    });
  }
}

export interface TransparenzregisterListCredentialsV1Response {
  items: Array<TransparenzregisterListCredentialsV1Response.Item>;
}

export namespace TransparenzregisterListCredentialsV1Response {
  /**
   * A stored Transparenzregister credential set. The password is never returned.
   */
  export interface Item {
    created_at: string;

    /**
     * Name of the credential set, used in `X-Credential-Name`. Example: "client_a"
     */
    name: string;

    /**
     * When the credentials were last stored under this name.
     */
    updated_at: string;

    /**
     * Transparenzregister username. Example: "compliance@example.com"
     */
    username: string;
  }
}

export interface TransparenzregisterSetCredentialsV1Params {
  /**
   * Password for Transparenzregister API access.
   */
  password: string;

  /**
   * Username for Transparenzregister API access. Example: "compliance@example.com"
   */
  username: string;

  /**
   * Name of this credential set. Letters, digits, `_` and `-` only, at most 64
   * characters; `sandbox` is reserved. Example: "client_a"
   */
  name?: string;
}

Transparenzregister.Extract = Extract;

export declare namespace Transparenzregister {
  export {
    type TransparenzregisterListCredentialsV1Response as TransparenzregisterListCredentialsV1Response,
    type TransparenzregisterSetCredentialsV1Params as TransparenzregisterSetCredentialsV1Params,
  };

  export {
    Extract as Extract,
    type TransparenzregisterDocument as TransparenzregisterDocument,
    type TransparenzregisterExtract as TransparenzregisterExtract,
    type TransparenzregisterGroup as TransparenzregisterGroup,
    type TransparenzregisterReport as TransparenzregisterReport,
    type TransparenzregisterStatusFlags as TransparenzregisterStatusFlags,
    type TransparenzregisterUbo as TransparenzregisterUbo,
    type TransparenzregisterUboInterest as TransparenzregisterUboInterest,
    type TransparenzregisterUboNaturalPerson as TransparenzregisterUboNaturalPerson,
    type TransparenzregisterValidity as TransparenzregisterValidity,
    type TransparenzregisterValidityPoint as TransparenzregisterValidityPoint,
    type ExtractCreateV1Response as ExtractCreateV1Response,
    type ExtractCreateV1Params as ExtractCreateV1Params,
  };
}

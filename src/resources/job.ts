// File generated from our OpenAPI spec by Stainless. See CONTRIBUTING.md for details.

import { APIResource } from '../core/resource';
import * as CompanyAPI from './company';
import * as ExtractAPI from './transparenzregister/extract';
import { APIPromise } from '../core/api-promise';
import { RequestOptions } from '../internal/request-options';
import { path } from '../internal/utils/path';

export class JobResource extends APIResource {
  /**
   * Start a job
   */
  createV1(body: JobCreateV1Params, options?: RequestOptions): APIPromise<Job> {
    return this._client.post('/v1/jobs', { body, ...options });
  }

  /**
   * Get a job
   */
  getV1(jobID: string, options?: RequestOptions): APIPromise<Job> {
    return this._client.get(path`/v1/jobs/${jobID}`, options);
  }
}

export interface Job {
  /**
   * Unique job identifier. Example: f47ac10b-58cc-4372-a567-0e02b2c3d479
   */
  id: string;

  /**
   * Company the job refreshes. For `company` and `owners` jobs this is the company's
   * latest register ID, which differs from the requested one when the company moved
   * to another register. Example: DE-HRB-F1103-267645
   */
  company_id: string;

  created_at: string;

  document_category: JobDocumentCategory | null;

  /**
   * Until when a completed job returns `results`, 12 hours after it finished.
   */
  expires_at: string | null;

  finished_at: string | null;

  /**
   * Why a failed job failed: `not_available`, `timeout`, `forbidden`, `ambiguous` or
   * `internal_error`.
   */
  reason: 'not_available' | 'timeout' | 'forbidden' | 'ambiguous' | 'internal_error' | null;

  /**
   * The result of a completed job. Only the field of the job's type is set.
   */
  results: Job.Results | null;

  status: 'pending' | 'completed' | 'failed';

  type: JobType;
}

export namespace Job {
  /**
   * The result of a completed job. Only the field of the job's type is set.
   */
  export interface Results {
    /**
     * The refreshed company of a `company` job.
     */
    company: CompanyAPI.CompanyGetDetailsV1Response | null;

    /**
     * The fetched document of a `document` job.
     */
    document: Results.Document | null;

    /**
     * The refreshed owners of an `owners` job.
     */
    owners: CompanyAPI.CompanyGetOwnersV1Response | null;

    /**
     * Transparenzregister extract resource including processing state, parsed report,
     * and downloadable documents.
     */
    transparenzregister: ExtractAPI.TransparenzregisterExtract | null;
  }

  export namespace Results {
    /**
     * The fetched document of a `document` job.
     */
    export interface Document {
      file_date: string | null;

      file_name: string | null;

      /**
       * Download URL of the document. It expires; read the job again for a new one.
       */
      url: string;
    }
  }
}

export type JobDocumentCategory =
  | 'current_printout'
  | 'chronological_printout'
  | 'historical_printout'
  | 'structured_information'
  | 'shareholder_list'
  | 'articles_of_association';

export type JobType = 'company' | 'owners' | 'document' | 'transparenzregister';

export interface JobCreateV1Params {
  /**
   * Unique company identifier. Example: DE-HRB-F1103-267645
   */
  company_id: string;

  type: JobType;

  /**
   * Name of the stored Transparenzregister credentials to use. Only allowed for
   * `transparenzregister` jobs. Example: default
   */
  credential_name?: string;

  document_category?: JobDocumentCategory;
}

export declare namespace JobResource {
  export {
    type Job as Job,
    type JobDocumentCategory as JobDocumentCategory,
    type JobType as JobType,
    type JobCreateV1Params as JobCreateV1Params,
  };
}

# Search

Types:

- <code><a href="./src/resources/search.ts">CompanyLegalForm</a></code>
- <code><a href="./src/resources/search.ts">CompanyRegisterType</a></code>
- <code><a href="./src/resources/search.ts">CompanySearch</a></code>
- <code><a href="./src/resources/search.ts">CompanySearchResponseItem</a></code>
- <code><a href="./src/resources/search.ts">Pagination</a></code>
- <code><a href="./src/resources/search.ts">SearchFilterBase</a></code>
- <code><a href="./src/resources/search.ts">SearchRequestPagination</a></code>
- <code><a href="./src/resources/search.ts">SearchAutocompleteCompaniesV1Response</a></code>
- <code><a href="./src/resources/search.ts">SearchFindInsolvenciesV1Response</a></code>
- <code><a href="./src/resources/search.ts">SearchFindPersonV1Response</a></code>
- <code><a href="./src/resources/search.ts">SearchLookupCompanyByURLResponse</a></code>
- <code><a href="./src/resources/search.ts">SearchMatchCompanyV1Response</a></code>

Methods:

- <code title="get /v1/autocomplete/company">client.search.<a href="./src/resources/search.ts">autocompleteCompaniesV1</a>({ ...params }) -> SearchAutocompleteCompaniesV1Response</code>
- <code title="post /v1/search/company">client.search.<a href="./src/resources/search.ts">findCompaniesV1</a>({ ...params }) -> CompanySearch</code>
- <code title="post /v1/search/insolvency">client.search.<a href="./src/resources/search.ts">findInsolvenciesV1</a>({ ...params }) -> SearchFindInsolvenciesV1Response</code>
- <code title="post /v1/search/person">client.search.<a href="./src/resources/search.ts">findPersonV1</a>({ ...params }) -> SearchFindPersonV1Response</code>
- <code title="get /v0/search/lookup">client.search.<a href="./src/resources/search.ts">lookupCompanyByURL</a>({ ...params }) -> SearchLookupCompanyByURLResponse</code>
- <code title="post /v1/resolve/company">client.search.<a href="./src/resources/search.ts">matchCompanyV1</a>({ ...params }) -> SearchMatchCompanyV1Response</code>

# Company

Types:

- <code><a href="./src/resources/company.ts">CompanyAddress</a></code>
- <code><a href="./src/resources/company.ts">CompanyCapital</a></code>
- <code><a href="./src/resources/company.ts">CompanyDocument</a></code>
- <code><a href="./src/resources/company.ts">CompanyGetDetailsV1Response</a></code>
- <code><a href="./src/resources/company.ts">CompanyGetOwnersV1Response</a></code>
- <code><a href="./src/resources/company.ts">CompanyName</a></code>
- <code><a href="./src/resources/company.ts">CompanyOwnerLegalPerson</a></code>
- <code><a href="./src/resources/company.ts">CompanyOwnerNaturalPerson</a></code>
- <code><a href="./src/resources/company.ts">CompanyPurpose</a></code>
- <code><a href="./src/resources/company.ts">CompanyRegister</a></code>
- <code><a href="./src/resources/company.ts">CompanyRelationType</a></code>
- <code><a href="./src/resources/company.ts">EntityType</a></code>
- <code><a href="./src/resources/company.ts">MergedReportRow</a></code>
- <code><a href="./src/resources/company.ts">MergedReportTable</a></code>
- <code><a href="./src/resources/company.ts">ReportRow</a></code>
- <code><a href="./src/resources/company.ts">ReportTable</a></code>
- <code><a href="./src/resources/company.ts">RepresentationRole</a></code>
- <code><a href="./src/resources/company.ts">Source</a></code>
- <code><a href="./src/resources/company.ts">CompanyGetContactV0Response</a></code>
- <code><a href="./src/resources/company.ts">CompanyGetFinancialsV1Response</a></code>
- <code><a href="./src/resources/company.ts">CompanyGetHistoricalOwnersV1Response</a></code>
- <code><a href="./src/resources/company.ts">CompanyGetHoldingsV1Response</a></code>
- <code><a href="./src/resources/company.ts">CompanyGetUbosV1Response</a></code>

Methods:

- <code title="get /v0/company/{company_id}/contact">client.company.<a href="./src/resources/company.ts">getContactV0</a>(companyID) -> CompanyGetContactV0Response</code>
- <code title="get /v1/company/{company_id}">client.company.<a href="./src/resources/company.ts">getDetailsV1</a>(companyID, { ...params }) -> CompanyGetDetailsV1Response</code>
- <code title="get /v1/company/{company_id}/financials">client.company.<a href="./src/resources/company.ts">getFinancialsV1</a>(companyID) -> CompanyGetFinancialsV1Response</code>
- <code title="get /v1/company/{company_id}/owners/historical">client.company.<a href="./src/resources/company.ts">getHistoricalOwnersV1</a>(companyID) -> CompanyGetHistoricalOwnersV1Response</code>
- <code title="get /v1/company/{company_id}/holdings">client.company.<a href="./src/resources/company.ts">getHoldingsV1</a>(companyID) -> CompanyGetHoldingsV1Response</code>
- <code title="get /v1/company/{company_id}/owners">client.company.<a href="./src/resources/company.ts">getOwnersV1</a>(companyID, { ...params }) -> CompanyGetOwnersV1Response</code>
- <code title="get /v1/company/{company_id}/ubo">client.company.<a href="./src/resources/company.ts">getUbosV1</a>(companyID) -> CompanyGetUbosV1Response</code>

# Document

Types:

- <code><a href="./src/resources/document.ts">Document</a></code>
- <code><a href="./src/resources/document.ts">DocumentGetRealtimeV1Response</a></code>

Methods:

- <code title="get /v1/document/{document_id}">client.document.<a href="./src/resources/document.ts">getCachedV1</a>(documentID) -> Document</code>
- <code title="get /v1/document">client.document.<a href="./src/resources/document.ts">getRealtimeV1</a>({ ...params }) -> DocumentGetRealtimeV1Response</code>

# Person

Types:

- <code><a href="./src/resources/person.ts">PersonGetDetailsV1Response</a></code>
- <code><a href="./src/resources/person.ts">PersonGetHoldingsV1Response</a></code>

Methods:

- <code title="get /v1/person/{person_id}">client.person.<a href="./src/resources/person.ts">getDetailsV1</a>(personID) -> PersonGetDetailsV1Response</code>
- <code title="get /v1/person/{person_id}/holdings">client.person.<a href="./src/resources/person.ts">getHoldingsV1</a>(personID) -> PersonGetHoldingsV1Response</code>

# Monitor

Types:

- <code><a href="./src/resources/monitor.ts">MonitorCreateResponse</a></code>
- <code><a href="./src/resources/monitor.ts">MonitorListResponse</a></code>

Methods:

- <code title="post /v1/monitor">client.monitor.<a href="./src/resources/monitor.ts">create</a>({ ...params }) -> MonitorCreateResponse</code>
- <code title="get /v1/monitor">client.monitor.<a href="./src/resources/monitor.ts">list</a>() -> MonitorListResponse</code>
- <code title="delete /v1/monitor/{entity_id}">client.monitor.<a href="./src/resources/monitor.ts">delete</a>(entityID) -> void</code>

# Transparenzregister

Types:

- <code><a href="./src/resources/transparenzregister/transparenzregister.ts">TransparenzregisterListCredentialsV1Response</a></code>

Methods:

- <code title="delete /v1/transparenzregister/credentials/{name}">client.transparenzregister.<a href="./src/resources/transparenzregister/transparenzregister.ts">deleteCredentialsV1</a>(name) -> void</code>
- <code title="get /v1/transparenzregister/credentials">client.transparenzregister.<a href="./src/resources/transparenzregister/transparenzregister.ts">listCredentialsV1</a>() -> TransparenzregisterListCredentialsV1Response</code>
- <code title="post /v1/transparenzregister/credentials">client.transparenzregister.<a href="./src/resources/transparenzregister/transparenzregister.ts">setCredentialsV1</a>({ ...params }) -> void</code>

## Extract

Types:

- <code><a href="./src/resources/transparenzregister/extract.ts">TransparenzregisterDocument</a></code>
- <code><a href="./src/resources/transparenzregister/extract.ts">TransparenzregisterExtract</a></code>
- <code><a href="./src/resources/transparenzregister/extract.ts">TransparenzregisterGroup</a></code>
- <code><a href="./src/resources/transparenzregister/extract.ts">TransparenzregisterReport</a></code>
- <code><a href="./src/resources/transparenzregister/extract.ts">TransparenzregisterStatusFlags</a></code>
- <code><a href="./src/resources/transparenzregister/extract.ts">TransparenzregisterUbo</a></code>
- <code><a href="./src/resources/transparenzregister/extract.ts">TransparenzregisterUboInterest</a></code>
- <code><a href="./src/resources/transparenzregister/extract.ts">TransparenzregisterUboNaturalPerson</a></code>
- <code><a href="./src/resources/transparenzregister/extract.ts">TransparenzregisterValidity</a></code>
- <code><a href="./src/resources/transparenzregister/extract.ts">TransparenzregisterValidityPoint</a></code>
- <code><a href="./src/resources/transparenzregister/extract.ts">ExtractCreateV1Response</a></code>

Methods:

- <code title="post /v1/transparenzregister/extracts">client.transparenzregister.extract.<a href="./src/resources/transparenzregister/extract.ts">createV1</a>({ ...params }) -> ExtractCreateV1Response</code>
- <code title="get /v1/transparenzregister/extracts/{extract_id}">client.transparenzregister.extract.<a href="./src/resources/transparenzregister/extract.ts">getV1</a>(extractID) -> TransparenzregisterExtract</code>

# Usage

Types:

- <code><a href="./src/resources/usage.ts">UsageGetCreditsV1Response</a></code>

Methods:

- <code title="get /v1/credits">client.usage.<a href="./src/resources/usage.ts">getCreditsV1</a>() -> UsageGetCreditsV1Response</code>

# Insolvency

Types:

- <code><a href="./src/resources/insolvency.ts">InsolvencyAdministrationKind</a></code>
- <code><a href="./src/resources/insolvency.ts">InsolvencyDebtorKind</a></code>
- <code><a href="./src/resources/insolvency.ts">InsolvencyProceedingKind</a></code>
- <code><a href="./src/resources/insolvency.ts">InsolvencyStatus</a></code>
- <code><a href="./src/resources/insolvency.ts">InsolvencyGetDetailsV1Response</a></code>

Methods:

- <code title="get /v1/insolvency/{insolvency_id}">client.insolvency.<a href="./src/resources/insolvency.ts">getDetailsV1</a>(insolvencyID) -> InsolvencyGetDetailsV1Response</code>

# Job

Types:

- <code><a href="./src/resources/job.ts">Job</a></code>
- <code><a href="./src/resources/job.ts">JobDocumentCategory</a></code>
- <code><a href="./src/resources/job.ts">JobType</a></code>

Methods:

- <code title="post /v1/jobs">client.job.<a href="./src/resources/job.ts">createV1</a>({ ...params }) -> Job</code>
- <code title="get /v1/jobs/{job_id}">client.job.<a href="./src/resources/job.ts">getV1</a>(jobID) -> Job</code>

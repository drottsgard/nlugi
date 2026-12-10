## debt;

backend/src/services/filings/get-filings.ts; getFilings initiates a secClient, making it bound to it. harder to test

frontend services are not held by the react lifecycle.
would have liked to have them be provided in e.g. a provider.

## other;


backend/src/clients/sec-client.ts; could be improved by validating the response.

Pagination, cache the SEC requests?
Cache in general towards sec/edgar?

Possible that requests can go off when a request is in flight.
E.g. asking for another ticker while pressing Prev/Next.
Can be fixed by disabling while request is ongoing.

ServiceLayer errors should not be returned to the client.
They should be used by the consumer of the service to decide how they want to handle it.

Pagination should be moved into the service layer.

Filtering and sort could be improved to not iterate over the list of filings
again. First it iterates over each filing in the map function. Next it iterates
over each item after its mapped if there is a filter.

Error handling could be improved.

If one ticker is not correct in GET /companies/summaries, then we get 404.
Could be improved with partial records.

Frontend UI states could be improved (Loading, Empty results, Initial states, Error states)

no tests

## assumptions;

I assume that more endpoints should not be created.
Other endpoints COULD be implemented to support some better features/UX.

GET /filings/summary
The assignment reads "given a set of companies".
My interpretation of that is that the endpoint accepts a list of companies (by ticker).

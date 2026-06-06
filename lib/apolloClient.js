import { ApolloClient, InMemoryCache, HttpLink } from '@apollo/client'

let apolloClient = null

const createApolloClient = (absoluteUrl = '') => {
  const uri = absoluteUrl
    ? `${absoluteUrl}/api/graphql`
    : '/api/graphql'

  return new ApolloClient({
    ssrMode: typeof window === 'undefined',
    link: new HttpLink({ uri, fetch }),
    cache: new InMemoryCache(),
  })
}

export const initializeApollo = (initialState = null, absoluteUrl = '') => {
  const client = apolloClient ?? createApolloClient(absoluteUrl)

  if (initialState) {
    client.cache.restore(initialState)
  }

  if (typeof window === 'undefined') return client
  if (!apolloClient) apolloClient = client
  return apolloClient
}

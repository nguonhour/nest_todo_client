import {
  ApolloClient,
  InMemoryCache,
  HttpLink,
  split,
} from "@apollo/client/core";
import { GraphQLWsLink } from "@apollo/client/link/subscriptions";
import { createClient } from "graphql-ws";
import { getMainDefinition } from "@apollo/client/utilities";

const hasuraRole = import.meta.env.VITE_HASURA_ROLE as string;
const hasuraAdminSecret = import.meta.env.VITE_HASURA_ADMIN_SECRET as
  | string
  | undefined;

const hasuraHeaders: Record<string, string> = {
  "x-hasura-role": hasuraRole,
};

if (hasuraAdminSecret) {
  hasuraHeaders["x-hasura-admin-secret"] = hasuraAdminSecret;
}

const httpLink = new HttpLink({
  uri: import.meta.env.VITE_HASURA_HTTP as string,
  headers: hasuraHeaders,
});

// Optional (for subscriptions)
const wsLink = new GraphQLWsLink(
  createClient({
    url: import.meta.env.VITE_HASURA_WS as string,
    connectionParams: async () => ({
      headers: hasuraHeaders,
    }),
  }),
);

const link = split(
  ({ query }) => {
    const def = getMainDefinition(query);
    return (
      def.kind === "OperationDefinition" && def.operation === "subscription"
    );
  },
  wsLink,
  httpLink,
);

export const apolloClient = new ApolloClient({
  link,
  cache: new InMemoryCache(),
});

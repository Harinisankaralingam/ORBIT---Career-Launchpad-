import Nova from './Nova';
export default function State({ loading, error }) {
  return loading ? <Nova pose="loading" text="Loading…" /> : <Nova pose="error" text={error} />;
}

import { Form, useSearchParams } from 'react-router';

function Header() {
  const [searchParams] = useSearchParams();
  const search = searchParams.get('search') ?? '';

  return (
    <header>
      <h1>Rick and Morty App</h1>
      <Form method="get" action="/">
        <input
          key={search}
          type="search"
          name="search"
          placeholder="Search characters..."
          defaultValue={search}
        />

        <button type="submit">Search</button>
      </Form>
    </header>
  );
}

export default Header;

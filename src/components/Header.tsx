import { Form, Link, useSearchParams } from 'react-router';

function Header() {
  const [searchParams] = useSearchParams();
  const name = searchParams.get('name') ?? '';

  return (
    <header>
      <h1>Rick and Morty App</h1>
      <Form method="get" action="/">
        <input
          key={name}
          type="search"
          name="name"
          placeholder="Search characters..."
          defaultValue={name}
        />

        <button type="submit">Search</button>
      </Form>
      <div className="header-buttons">
        <Link to="/about" className="button">
          About
        </Link>
        <Link to="/" className="button">
          Back to Home
        </Link>
      </div>
    </header>
  );
}

export default Header;

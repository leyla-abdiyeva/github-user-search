import { useAppSelector } from './store/hooks';
import { SearchForm, UserCard, LoadingSpinner, ErrorMessage } from './components';
import './App.css';

function App() {
  const { user, isLoading, error } = useAppSelector((state) => state.user);

  return (
    <div className="app">
      <header className="header">
        <h1>GitHub User Search</h1>
        <p>Find any GitHub user by their username</p>
      </header>

      <main className="main">
        <SearchForm />

        <div className="result">
          {isLoading && <LoadingSpinner />}
          {error && !isLoading && <ErrorMessage message={error} />}
          {user && !isLoading && <UserCard user={user} />}
        </div>
      </main>
    </div>
  );
}

export default App;

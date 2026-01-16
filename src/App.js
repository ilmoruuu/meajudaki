import './App.css';

function App() {
  const nome = "Murilo";

  function soma(a, b) {
    return a + b;
  }

  const url = "https://images-wixmp-ed30a86b8c4ca887773594c2.wixmp.com/f/154f9a5d-33ec-452d-a378-a37f2fa606d3/dk3hz9d-41a2e1d6-8807-425c-b4a0-fd33e89e4258.png/v1/fill/w_500,h_500/ralsei_plush_png_by_imjustarandompersonl_dk3hz9d-fullview.png?token=eyJ0eXAiOiJKV1QiLCJhbGciOiJIUzI1NiJ9.eyJzdWIiOiJ1cm46YXBwOjdlMGQxODg5ODIyNjQzNzNhNWYwZDQxNWVhMGQyNmUwIiwiaXNzIjoidXJuOmFwcDo3ZTBkMTg4OTgyMjY0MzczYTVmMGQ0MTVlYTBkMjZlMCIsIm9iaiI6W1t7ImhlaWdodCI6Ijw9NTAwIiwicGF0aCI6Ii9mLzE1NGY5YTVkLTMzZWMtNDUyZC1hMzc4LWEzN2YyZmE2MDZkMy9kazNoejlkLTQxYTJlMWQ2LTg4MDctNDI1Yy1iNGEwLWZkMzNlODllNDI1OC5wbmciLCJ3aWR0aCI6Ijw9NTAwIn1dXSwiYXVkIjpbInVybjpzZXJ2aWNlOmltYWdlLm9wZXJhdGlvbnMiXX0.6umzE16zeHzykU5Q_-bQ4ZzbWRo51syoXApt4aLVVU4"
  return (
    <div className='App'>
      <h1>MeAjudaki</h1>
      <p>Olá {nome}</p>
      <p>Soma: {soma(2, 2)}</p>
      <img src={url} alt="Ralsei" />
    </div>
  );
}

export default App;

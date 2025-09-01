import './App.css'; // Supondo que os estilos do card estejam aqui.
import ProfileCard from './components/profileCard';

function App() {
  // 2. Nossos dados continuam sendo um simples array de objetos.
  const profilesData = [
    {   
        id: 1,
        imageUrl: 'https://github.com/account',
        name: 'Jorge Leon Rodrigues Martins',
        title: 'Cursando engenharia de software',
        github: 'https://github.com/LeonMartim'
    },
    {
        id: 2,
        imageUrl: 'https://avatars.githubusercontent.com/u/83673366?v=4',
        name: 'Ramones',
        title: 'Um estudante de ciência da computação',
        github: 'https://github.com/ramonnezzz'
    },
    {
        id: 3,
        imageUrl: 'https://avatars.githubusercontent.com/u/84362966?v=4',
        name: 'Yasmin Garcia Borges',
        title: 'Cursando engenharia de software',
        github: 'https://github.com/yasmingarciab'
    },
];

  // 3. A mágica do React: usamos .map() para transformar dados em componentes.
  return (
    <div className="App">
      <h1>Exemplo com React</h1>
      <div className="profiles-container">
        {profilesData.map(profile => (
          <ProfileCard
            key={profile.id} // Chave especial para o React otimizar a lista
            name={profile.name}
            title={profile.title}
            imageUrl={profile.imageUrl}
            github={profile.github}
          />
        ))}
      </div>
    </div>
  );
}

export default App

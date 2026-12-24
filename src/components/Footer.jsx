import { useAuth } from '../context/AuthContext.jsx';
import Logo from './Logo.jsx';

export default function Footer() {
  const { user } = useAuth();

  if (!user) {
    return null;
  }

  return (
    <footer className="footer">
      <Logo />
      <section aria-labelledby="sobre-nosotros">
        <h2 id="sobre-nosotros">Sobre nosotros</h2>
        <div className="footer-text">
          <p>
            Esta biblioteca nació de libros donados. En familia decidimos abrirla a las personas de la localidad,
            porque creemos que los cambios pequeños también acercan el saber a los niños y a todo el que quiera
            aprender.
          </p>
          <p>
            Vivimos rodeados de ruido. Las redes sociales nos acostumbraron a la recompensa inmediata, y con ella
            perdemos la calma y el criterio propio. Un libro nos los devuelve: sin interrupciones, nos entretiene de
            forma sana, nos enseña a pensar y nos ayuda a reencontrarnos con nosotros mismos.
          </p>
        </div>
      </section>
    </footer>
  );
}

import { IconeDiferencial } from './Icons';

export default function Diferenciais({ itens = [] }) {
  if (itens.length === 0) return null;

  return (
    <section className="diferenciais" aria-label="Diferenciais do studio">
      <ul className="diferenciais-lista">
        {itens.map((item) => (
          <li key={item.titulo} className="diferencial">
            <span className="diferencial-icone">
              <IconeDiferencial nome={item.icone} />
            </span>
            <h3>{item.titulo}</h3>
            <p>{item.texto}</p>
          </li>
        ))}
      </ul>
    </section>
  );
}

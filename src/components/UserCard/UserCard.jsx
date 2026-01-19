import './UserCard.css'

export function UserCard({ user }) {
  const { name, age, city, active, img } = user

  return (
    <article className="userCard">
      <img className="userCard__img" src={img} alt={name} loading="lazy" />

      <div className="userCard__body">
        <div className="userCard__top">
          <h3 className="userCard__name">{name}</h3>
          <span className={`userCard__badge ${active ? 'is-active' : 'is-inactive'}`}>
            {active ? 'Active' : 'Inactive'}
          </span>
        </div>

        <div className="userCard__meta">
          <div className="userCard__row">
            <span className="userCard__label">Возраст</span>
            <span className="userCard__value">{age}</span>
          </div>
          <div className="userCard__row">
            <span className="userCard__label">Город</span>
            <span className="userCard__value">{city}</span>
          </div>
        </div>
      </div>
    </article>
  )
}



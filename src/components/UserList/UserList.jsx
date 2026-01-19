import { UserCard } from '../UserCard/UserCard.jsx'
import './UserList.css'

const users = [
  {
    name: 'Милли Бобби Браун',
    age: 22,
    city: 'Марбелья',
    active: true,
    img: 'https://i.obozrevatel.com/person/2025/2/4/34.png?size=180x180',
  },
  {
    name: 'Ноа Шнапп',
    age: 22,
    city: 'Нью-Йорк',
    active: false,
    img: 'https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcRF_Vkbzh9x0ySAVDSxRb70Euk8EmeW5VXeMk1VDzb_VvvF3DaK2ujW9XxWR4oafn9JGxUkYIdIgjcHe2prO_MNwvORp7okxiiidvFC4-4&s=10',
  },
  {
    name: 'Сэди Синк',
    age: 23,
    city: 'Бренхем',
    active: true,
    img: 'https://fr.web.img5.acsta.net/c_310_420/img/21/b5/21b526bcb9bc96d99fa31866ce3c6a97.jpg',
  },
  {
    name: 'Гейтен Матараццо',
    age: 23,
    city: 'Лондон',
    active: true,
    img: 'https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcTg7rxLbe4XNOiLRbrWlV0cWyyyxjvaK4hgEP1QJd5ATn8SuPUInSJ_OE1vUWVA90LMOZNN18mqQKVAvYVd9bEEJI4iTLdgKIJZXAbqBK8&s=10',
  },
]

export function UserList({ disable = false }) {
  if (disable === true) {
    return (
      <section className="userList userList--disabled">
        <div className="userList__disabledBox">
          <h2 className="userList__disabledTitle">Список отключён</h2>
          <p className="userList__disabledText">
            Переключите кнопку сверху, чтобы снова показать карточки пользователей.
          </p>
        </div>
      </section>
    )
  }

  return (
    <section className="userList">
      <div className="userList__grid">
        {users.map((user) => (
          <UserCard key={`${user.name}-${user.city}`} user={user} />
        ))}
      </div>
    </section>
  )
}



import axios from "axios";
import { useEffect, useState } from "react";

const UserListAxios = () => {
  const [data, setData] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);

  useEffect(() => {
    //useEffect 의 처리는 동기로 처리되게 되어있어서 위에 async를 넣으면 안된다.
    const fetchUsers = async () => {
      try {
        // const res = await fetch("https://jsonplaceholder.typicode.com/users");

        // if (!res.ok) throw new Error("서버 오류 발생");

        // const data = await res.json();

        // console.log(data);

        // setData(data); // useState에 저장

        const res = await axios.get("https://jsonplaceholder.typicode.com/users");

        if (!res.status === 200) return <p>❌ 서버 오류 발생: {res.status} 에러</p>;
        console.log(res.data);
        console.log(res.status);
        setData(res.data);
      } catch (err) {
        console.error(err);
        setError(err.message);
      } finally {
        setLoading(false);
      }
    };

    fetchUsers();
  }, []);

  if (loading) return <p>⏳ 사용자 목록 불러오는 중...</p>;

  if (error) return <p>❌ 오류 발생: {error}</p>;
  

  return (
    <div>
      <h2>👥 사용자 목록</h2>
      <ul>
        {data.length > 0
          ? data.map((user) => (
              <li key={user.id}>
                {user.name} {user.email}
              </li>
            ))
          : "❗ 불러올 데이터가 없습니다."}
      </ul>
    </div>
  );
};

export default UserListAxios;

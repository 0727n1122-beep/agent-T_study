// components/UserProfile.tsx

import {useEffect, useState} from "react";

// 1. randomuser API에서 사용자 정보 받아오기
// 2. 유저의 사진, 이름, 이메일 출력
// 3. 새로고침할 때마다 새로운 유저 정보 가져오기 

interface UserData {
    name: {
        first: string;
        last: string;
    };
    email: string;
    picture: {
        large: string;
    };
}

function UserProfile() {
    const [user, setUser] = useState<UserData | null>(null);

    const fetchUser = async () => {
        try {
            const response = await fetch("https://randomuser.me/api/");
            const data = await response.json();
            setUser(data.results[0]);
        } catch (error) {
            console.error("유저 정보를 가져오는 중 오류 발생 (ユーザー情報の取得中にエラー発生) :", error);
        }
    };

useEffect(() => {
  void fetchUser();
}, []);

return (
    <div style={{ marginBottom: "20px" }}>
        <h2>랜덤 유저 정보 ランダムなユーザー情報</h2>
        <button onClick={fetchUser} style={{ marginBottom: "10px" }}>새로고침 更新</button>

        {user && (
          <div style={{ display: "flex", alignItems: "center", gap: "20px" }}>
            <img src={user.picture.large} alt="User"/>
            <div>
              <p>이름: {user.name.first} {user.name.last}</p>
              <p>이메일: {user.email}</p>
            </div>
          </div>
        )}
        </div>
);
}

export default UserProfile;








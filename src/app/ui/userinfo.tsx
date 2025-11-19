
export interface IUserInfo{
    userEmail: string
}

export default function UserInfo(userInfo: IUserInfo){
    const regex = /@.*/i;
    const name = userInfo.userEmail.replace(regex, " ");

    return(
        <p className="p">Olá {name}</p>
    )
}
import Cookies from "js-cookie";
import { Bell, Heart, Home, MessageCircle, User } from "lucide-react";
const id = Cookies.get('id')
export const options = [
  { text: "Inicio",link:"/" ,icon:Home},
  {text: "Perfil",link:`/user/${id}` ,icon:User},
  {text: "Chat",link:"/" ,icon:MessageCircle},
  //  {text: "Guardados",link:"/" ,icon:Heart},
  //  {text: "Notificaciones",link:"/" ,icon:Bell}
];

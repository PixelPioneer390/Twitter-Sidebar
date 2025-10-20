// src/data/twitterdata.js
import { IoMdHome } from "react-icons/io";
import { FiMail } from "react-icons/fi";
import { FaBookmark, FaClipboardList, FaRegBell, FaSearch, FaUser } from "react-icons/fa";
import { MdMoreHoriz } from "react-icons/md";

export const twitterdata = [
  { icon: <IoMdHome />, title: "Home" },
  { icon: <FaSearch />, title: "Explore" },
  { icon: <FaRegBell />, title: "Notifications" },
  { icon: <FiMail />, title: "Messages" },
  { icon: <FaBookmark />, title: "Bookmarks" },
  { icon: <FaClipboardList />, title: "Lists" },
  { icon: <FaUser />, title: "Profile" },
  { icon: <MdMoreHoriz />, title: "More" },
];

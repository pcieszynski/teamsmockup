import { MessageSquare, Bell, Users, Calendar, Phone, MoreHorizontal, HelpCircle } from "lucide-react";

export function Sidebar() {
  return (
    <div className="sidebar">
      <div className="sidebar-top">
        <div className="sidebar-item">
          <Bell size={24} />
          <span>Activity</span>
        </div>
        <div className="sidebar-item active">
          <MessageSquare size={24} />
          <span>Chat</span>
        </div>
        <div className="sidebar-item">
          <Users size={24} />
          <span>Teams</span>
        </div>
        <div className="sidebar-item">
          <Calendar size={24} />
          <span>Calendar</span>
        </div>
        <div className="sidebar-item">
          <Phone size={24} />
          <span>Calls</span>
        </div>
      </div>
      <div className="sidebar-bottom">
        <div className="sidebar-item">
          <MoreHorizontal size={24} />
        </div>
        <div className="sidebar-item">
          <HelpCircle size={24} />
        </div>
      </div>
    </div>
  );
}

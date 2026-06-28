import React from 'react';
import { motion } from 'framer-motion';
import { Card } from '../components/ui/Card';
import { Button } from '../components/ui/Button';
import { 
  Users, 
  FileQuestion, 
  Settings, 
  Search, 
  Filter, 
  MoreVertical,
  Activity,
  UserPlus
} from 'lucide-react';

const AdminDashboard: React.FC = () => {
  return (
    <div className="space-y-8">
      <div className="flex justify-between items-end">
        <div>
          <h1 className="text-3xl font-bold">Admin Control Center</h1>
          <p className="text-muted-foreground">Manage users, questions, and system analytics.</p>
        </div>
        <div className="flex space-x-3">
           <Button variant="outline"><Filter size={18} className="mr-2" /> Filter</Button>
           <Button><UserPlus size={18} className="mr-2" /> Add Admin</Button>
        </div>
      </div>

      {/* Quick Stats */}
      <div className="grid grid-cols-1 md:grid-cols-4 gap-6">
        {[
          { label: 'Total Users', value: '42,910', icon: <Users />, delta: '+12%' },
          { label: 'Active Tests', value: '1,402', icon: <Activity />, delta: '+5%' },
          { label: 'Questions', value: '8,500', icon: <FileQuestion />, delta: '+200' },
          { label: 'Total Revenue', value: '$128K', icon: <Settings />, delta: '+15%' },
        ].map((stat, i) => (
          <Card key={i} glass className="p-6">
            <div className="flex justify-between items-center text-muted-foreground mb-4">
              <div className="p-2 bg-primary/10 text-primary rounded-lg">{stat.icon}</div>
              <span className="text-xs text-green-500 font-bold">{stat.delta}</span>
            </div>
            <p className="text-sm font-medium text-muted-foreground">{stat.label}</p>
            <h3 className="text-2xl font-bold mt-1">{stat.value}</h3>
          </Card>
        ))}
      </div>

      {/* User Management Table Section */}
      <Card glass className="p-0 overflow-hidden">
        <div className="p-6 border-b border-white/10 flex flex-col md:flex-row justify-between gap-4">
          <h3 className="text-xl font-bold">Recent User Signups</h3>
          <div className="flex items-center bg-secondary/30 rounded-xl px-4 py-2 border border-white/10 max-w-sm w-full">
            <Search size={18} className="text-muted-foreground mr-2" />
            <input 
              type="text" 
              placeholder="Search by name or email..." 
              className="bg-transparent border-none focus:ring-0 text-sm w-full"
            />
          </div>
        </div>
        
        <div className="overflow-x-auto">
          <table className="w-full text-left">
            <thead className="bg-secondary/50 text-xs uppercase tracking-wider text-muted-foreground">
              <tr>
                <th className="px-6 py-4 font-bold">User</th>
                <th className="px-6 py-4 font-bold">Status</th>
                <th className="px-6 py-4 font-bold">Tests</th>
                <th className="px-6 py-4 font-bold">Avg. Score</th>
                <th className="px-6 py-4 font-bold text-right font-bold">Actions</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-white/5">
              {[
                { name: 'Sarah Connor', email: 'sarah@resistance.com', status: 'Active', tests: 4, score: 92 },
                { name: 'John Doe', email: 'john@example.com', status: 'Inactive', tests: 1, score: 45 },
                { name: 'Alice Smith', email: 'alice@domain.org', status: 'Verified', tests: 12, score: 87 },
                { name: 'Bob Wilson', email: 'bob@gmail.com', status: 'Active', tests: 0, score: 0 },
                { name: 'Elena Gilbert', email: 'elena@mystic.com', status: 'Active', tests: 2, score: 78 },
              ].map((user, i) => (
                <tr key={i} className="hover:bg-white/5 transition-colors group">
                  <td className="px-6 py-4">
                    <div className="flex items-center space-x-3">
                      <div className="w-8 h-8 rounded-full bg-secondary flex items-center justify-center font-bold text-xs">
                        {user.name.charAt(0)}
                      </div>
                      <div>
                        <div className="font-bold text-sm">{user.name}</div>
                        <div className="text-xs text-muted-foreground">{user.email}</div>
                      </div>
                    </div>
                  </td>
                  <td className="px-6 py-4">
                    <span className={cn(
                      "px-2 py-0.5 rounded-full text-[10px] font-bold uppercase",
                      user.status === 'Active' ? "bg-green-500/10 text-green-500" :
                      user.status === 'Inactive' ? "bg-red-500/10 text-red-500" : "bg-blue-500/10 text-blue-500"
                    )}>
                      {user.status}
                    </span>
                  </td>
                  <td className="px-6 py-4 text-sm">{user.tests}</td>
                  <td className="px-6 py-4">
                     <div className="flex items-center space-x-2">
                       <div className="w-16 h-1.5 bg-secondary rounded-full overflow-hidden">
                         <div className="h-full bg-primary" style={{ width: `${user.score}%` }} />
                       </div>
                       <span className="text-xs font-bold">{user.score}%</span>
                     </div>
                  </td>
                  <td className="px-6 py-4 text-right">
                    <button className="p-1 hover:bg-secondary rounded opacity-0 group-hover:opacity-100 transition-opacity">
                      <MoreVertical size={16} />
                    </button>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
        <div className="p-4 border-t border-white/10 flex justify-center">
           <Button variant="ghost" size="sm" className="text-xs font-bold">View All Users</Button>
        </div>
      </Card>
      
      <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
        <Card glass className="p-6">
           <h3 className="font-bold mb-4">System Alerts</h3>
           <div className="space-y-4">
             <div className="p-3 bg-red-500/5 border border-red-500/10 rounded-xl text-xs text-red-500 flex items-center">
               <AlertCircle size={14} className="mr-2" /> Database latency detected in Region: US-East
             </div>
             <div className="p-3 bg-green-500/5 border border-green-500/10 rounded-xl text-xs text-green-500 flex items-center">
               <CheckCircle2 size={14} className="mr-2" /> All 45 proctoring microservices are online
             </div>
           </div>
        </Card>
        <Card glass className="p-6 flex flex-col justify-center items-center text-center">
           <h3 className="font-bold mb-2">Generate Report</h3>
           <p className="text-xs text-muted-foreground mb-6">Create a comprehensive PDF report of system performance.</p>
           <Button className="w-full">Download System Audit</Button>
        </Card>
      </div>
    </div>
  );
};

export default AdminDashboard;

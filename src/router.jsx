import { Route, Routes } from 'react-router'
import MyProfile from './components/MyProfile'
import TeamExample from './users/App'
import JoyMessagesTemplate from './messages/messages'
import JoyOrderDashboardTemplate from './orders/App'
import RentalDashboard from './dashboard/App'
import TodoList from './tasks/tasks'

const RouterComp = () => {
  return (
    <div>
        <Routes>
          <Route path='/' element={<JoyOrderDashboardTemplate/>}/>
            <Route path='/home' element={<MyProfile/>}/>
            <Route path='/dashboard' element={<RentalDashboard/>}/>
            <Route path='/order' element={<JoyOrderDashboardTemplate/>}/>
            <Route path='task' element={<TodoList/>}/>
            <Route path='/messages' element={<JoyMessagesTemplate/>}/>
            <Route path='/users' element={<TeamExample/>}/>
        </Routes>
    </div>
  )
}

export default RouterComp
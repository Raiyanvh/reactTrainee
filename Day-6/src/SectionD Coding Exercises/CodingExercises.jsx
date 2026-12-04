import './CodingExercises.css'
import PostComments from './Post and Comments/PostComments'
import ServiceLayer from './Service Layer Refactor/ServiceLayer'
import UserDirectory from './User Directory/UserDirectory'

function CodingExercises() {
  return (
    <div>
        <UserDirectory/>
        <PostComments/>
        <ServiceLayer/>
    </div>
  )
}

export default CodingExercises
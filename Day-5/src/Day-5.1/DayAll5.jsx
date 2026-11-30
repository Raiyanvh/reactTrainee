import DomElement from "./10. DOM element/DomElement"
import AppLiftup from "./4. Lifting State Up/AppLiftup"
import PropDrilling from "./5. Prop Drilling/PropDrilling"
import './DayAll5.css'

function DayAll5() {
  return (
    <div>
        {/* 4. Lifting State Up */}
        <div className="container-box">
            <AppLiftup/>
        </div>

        {/* 5. Prop Drilling */}
        <div className="container-box">
            <PropDrilling/>
        </div>

        {/* 10. DOM Element */}
        <div className="container-box">
            <DomElement/>
        </div>
    </div>
  )
}

export default DayAll5
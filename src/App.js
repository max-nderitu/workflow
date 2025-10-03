import { useState } from "react";
import { BrowserRouter as Router,Switch,Route } from "react-router-dom";
import Navbar from "./Component/Navbar";
import Header from "./Component/Header/Header";
import { Context } from "./Context/Context";
import Overview from "./Pages/Overview/Overview";
import Workflow from "./Pages/Workflow/Workflow";
import Analytics from "./Pages/Analytics/Analytics";
import Templates from "./Pages/Templates/Templates";
import Team from "./Pages/Team/Team";
import Setting from "./Pages/Setting/Setting";
import AllWorkflows from "./Pages/Workflow/AllWorkflows";
import { Worker } from "./Working";
import WorkflowTable from "./Pages/Workflow/Recent";
import NoTemplates from "./Pages/Workflow/NoTemplate";


import Billing1 from "./Pages/Setting/Billing";
import NotificationPreferences from "./Pages/Setting/Notification";
import Preferences1 from "./Pages/Setting/Peferences";
import Profile1 from "./Pages/Setting/Profile";
import Performance from "./Pages/Analytics/Performance";
import Usage1 from "./Pages/Analytics/Usage";
import ErrorDashboard from "./Pages/Analytics/Website";
import AnalticFlow1 from "./Pages/Analytics/AnalyticFlow";



function App() {
  const[work,setWork]=useState(Worker)
   const[detail,setDetail]=useState([])
   const[close,setClose]=useState(false)
  const[search,setSearch]=useState("")
  const[find,setFind]=useState("")
  const[selected,setSelected]=useState("Select One")
  const[isActive,setisActive]=useState(false)
  const[isSet,setisSet]=useState(false)
  const[give,setGive]=useState("")
const view=(work)=>{ setDetail([{...work}])
    setClose(true)
  }
   return (
    <div className="App"><Context.Provider value={{work,detail,setDetail,close,setClose,view,setWork,give,setGive,isSet,setisSet,search,setSearch,find,setFind,isActive,setisActive,selected,setSelected}}>
      <Router>
        <Navbar/><Header/>
        <Switch>
        <Route exact path="/"><Overview/></Route>
        <Route path="/workflow"><Workflow/></Route>
        <Route path="/analytics"><Analytics/></Route>
        <Route path="/templates"><Templates/></Route>
        <Route path="/team"><Team/></Route>
        <Route path="/setting"><Setting/></Route>
        <Route path="/allworkflows"><AllWorkflows/></Route>
        <Route path="/recent"><WorkflowTable/></Route>
        <Route path='/notemplate'><NoTemplates/></Route>
        <Route path='/usagepattern'><Usage1/></Route>
         <Route path="/perfomance" ><Performance/></Route>
         <Route path='/erroranalysis'><AnalticFlow1/></Route>
         <Route path="/errorworkflow" ><ErrorDashboard/></Route>
         <Route path="/billing" ><Billing1/></Route>
         <Route path="/notification" ><NotificationPreferences/></Route>
         <Route path="/perference" ><Preferences1/></Route>
         <Route path="/profile" ><Profile1/></Route>
        </Switch>
      </Router>
    </Context.Provider>
   
    </div>
  );
}

export default App;

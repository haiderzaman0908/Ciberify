import React, {useState} from 'react'
import Dropdown from '../Dropdown/Dropdown';
import DropdownAgents from '../Dropdown/DropdownAgents';
import DropdownIndustries from '../Dropdown/DropdownIndustries';
import DropDownOthers from '../Dropdown/DropDownOthers';

const HeaderMenu = () => {
  const [Hovered, setHovered] = useState(false);
  const [showAgents, setshowAgents] = useState(false);
  const [showIndustries, setshowIndustries] = useState(false);
  const [showOthers, setshowOthers] = useState(false);
  return (
    <ul className='flex flex-col lg:flex-row gap-5 lg:gap-9 text-sm font-[font1]'>
      <li className='cursor-pointer transition-all text-primary hover:text-primary'>Home</li>
      <li className='cursor-pointer transition-all hover:text-primary relative' 
        onMouseEnter={() => setHovered(true)}
        onMouseLeave={() => setHovered(false)}
      >Services 
        <span className='relative'>
          <svg className='invisible lg:visible' xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="3" stroke-linecap="round" stroke-linejoin="round" class="lucide lucide-circle text-primary fill-primary/20 size-1.5 absolute -right-1 top-0" aria-hidden="true"><circle cx="12" cy="12" r="10"></circle></svg>    
        </span>
        {Hovered && <Dropdown />}
      </li>
      <li className='cursor-pointer transition-all hover:text-primary relative' 
        onMouseEnter={() => setshowAgents(true)}
        onMouseLeave={() => setshowAgents(false)}
      >Agents
        <span className='relative'>
          <svg className='invisible lg:visible' xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="3" stroke-linecap="round" stroke-linejoin="round" class="lucide lucide-circle text-primary fill-primary/20 size-1.5 absolute -right-1 top-0" aria-hidden="true"><circle cx="12" cy="12" r="10"></circle></svg>    
        </span>
        {showAgents && <DropdownAgents />}
      </li>
      <li className='cursor-pointer transition-all hover:text-primary relative'
        onMouseEnter={() => setshowIndustries(true)}
        onMouseLeave={() => setshowIndustries(false)}
      >Industries
        <span className='relative'>
          <svg className='invisible lg:visible' xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="3" stroke-linecap="round" stroke-linejoin="round" class="lucide lucide-circle text-primary fill-primary/20 size-1.5 absolute -right-1 top-0" aria-hidden="true"><circle cx="12" cy="12" r="10"></circle></svg>    
        </span>
        {showIndustries && <DropdownIndustries />}
      </li>
      <li className='cursor-pointer transition-all hover:text-primary'>Case Studies</li>
      <li className='cursor-pointer transition-all hover:text-primary'>Contact Us</li>
      <li className='cursor-pointer transition-all hover:text-primary relative'
        onMouseEnter={() => setshowOthers(true)}
        onMouseLeave={() => setshowOthers(false)}
      >Others
        <span className='relative'>
          <svg className='invisible lg:visible' xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="3" stroke-linecap="round" stroke-linejoin="round" class="lucide lucide-circle text-primary fill-primary/20 size-1.5 absolute -right-1 top-0" aria-hidden="true"><circle cx="12" cy="12" r="10"></circle></svg>    
        </span>
        {showOthers && <DropDownOthers />}
      </li>
    </ul>
  )
}

export default HeaderMenu

import { NavigationMenu, NavigationMenuItem, NavigationMenuLink, NavigationMenuList } from  "../ui/navigation-menu"
import { Link, useLocation } from "react-router"


export const CustomMenu = () => {

  const { pathname } = useLocation();
  console.log({pathname})


  return (
    <NavigationMenu>
    <NavigationMenuList>
      {/* Home */}
      <NavigationMenuItem>
      <NavigationMenuLink asChild className="bg-slate-200 rounded-md p-2">
        
        <Link to="/">Inicio</Link>
      </NavigationMenuLink>
    </NavigationMenuItem>
    {/* Search */}
    <NavigationMenuItem>
      <NavigationMenuLink asChild className="bg-slate-200 rounded-md p-2">
        <Link to="/search">Buscar superhéroes</Link>
      </NavigationMenuLink>
    </NavigationMenuItem>
    </NavigationMenuList>
  </NavigationMenu>
  )
}

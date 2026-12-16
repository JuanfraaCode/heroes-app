import { useQuery } from "@tanstack/react-query";

import { SearchControls } from "./ui/SearchControls";
import { HeroStats } from "@/heroes/components/HeroStats";
import { CustomJumbotron } from "@/components/custom/CustomJumbotron";
import { CustomBreadcrumbs } from "@/components/custom/CustomBreadcrumbs";
import { searchHeroesAction } from "@/heroes/actions/search-heroes.action";
import { useSearchParams } from "react-router";
import { HeroGrid } from "@/heroes/components/HeroGrid";

export const SearchPage = () => {

  const [searchParams] = useSearchParams();

  const name = searchParams.get('name') ?? undefined;
  const strength = searchParams.get('strength') ?? undefined;

  const { data: heroes = [], error ,isError } = useQuery({
    queryKey: ['search', {name, strength}],
    queryFn: () => searchHeroesAction({name, strength}),
    staleTime: 1000 * 60 * 5,
    retry: false,
  });


  return (
    <>
    <CustomJumbotron
      title="Búsqueda de SuperHéroes"
      description="Descubre, explora y administra super héroes"/>
      
    <CustomBreadcrumbs currentPage="Buscador de héroes"
      // breadcrumbs={
      //   [
      //     {label: 'Home1', to:'/'},
      //     {label: 'Home2', to:'/'},
      //     {label: 'Home3', to:'/'}
      //   ]
      // }
      />

    {/* Stats Dashboard */}
    <HeroStats />

    {/* Filter and search */}
    <SearchControls />
    {
      isError && <p>Error: {error.message}</p>
    }
    {
     !isError && name && (
     <HeroGrid heroes={heroes} />
    )}

    </>
  );
};

export default SearchPage;

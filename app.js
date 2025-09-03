
mkdir death-star
touch death-star/darth-vader.txt death-star/princess-leia.txt death-star/storm-trooper.txt

mkdir galaxy-far-far-away
mkdir galaxy-far-far-away/tatooine
touch galaxy-far-far-away/tatooine/luke.txt galaxy-far-far-away/tatooine/ben-kenobi.txt

mkdir galaxy-far-far-away/tatooine/millenium-falcon
touch galaxy-far-far-away/tatooine/millenium-falcon/han-solo.txt galaxy-far-far-away/tatooine/millenium-falcon/chewbacca.txt

// Part 2

cp death-star/storm-trooper.txt galaxy-far-far-away/tatooine/

// Part 3

mv galaxy-far-far-away/tatooine/luke.txt galaxy-far-far-away/tatooine/millenium-falcon/
mv galaxy-far-far-away/tatooine/ben-kenobi.txt galaxy-far-far-away/tatooine/millenium-falcon/

mv galaxy-far-far-away/tatooine/millenium-falcon galaxy-far-far-away/

mv galaxy-far-far-away/millenium-falcon death-star/

mv death-star/princess-leia.txt death-star/millenium-falcon/


//Part 4
mv death-star/millenium-falcon/ben-kenobi.txt death-star/millenium-falcon/obi-wan.txt

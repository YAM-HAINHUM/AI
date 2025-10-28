food(banana).
food(pizza).
food(apple).
food(idli).
food(rice).
eats(sam, idli).
eats(sam, rice).
eats(bill, X) :- eats(sam, X).
eats(john, apple).
eats(john, pizza).
alive(sam).
alive(john).

likes(ravi, X) :- food(X), eats(ravi, X).
likes(ravi, X) :- food(X), \+ harmed(ravi).
likes(bill, X) :- eats(bill, X), food(X).
likes(john, X) :- eats(john, X), food(X).
healthy(X) :- eats(X, Y), food(Y), alive(X).
friend(X, Y) :- eats(X, Z), eats(Y, Z).
similar_diet(X, Y) :- eats(X, A), eats(Y, B), A = B.
shared_interest(X, Y) :- friend(X, Y); similar_diet(X, Y).

?- likes(ravi, idli).
?- likes(bill, idli).
?- likes(john, pizza).
?- healthy(sam).
?- healthy(john).
?- friend(sam, bill).
?- friend(sam, john).
?- similar_diet(bill, sam).
?- shared_interest(bill, sam).
?- shared_interest(john, sam).

% Input: food(banana), food(pizza), food(apple), food(idli), food(rice), eats(sam, idli), eats(sam, rice), eats(bill, X):-eats(sam,X), eats(john,apple), eats(john,pizza), alive(sam), alive(john)

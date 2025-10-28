indian(rajiv).
indian(sita).
enemy(xyz, india).
enemy(abc, india).
nuclear_warhead(w1).
nuclear_warhead(w2).
nuclear_warhead(w3).
owns(xyz, w1).
owns(abc, w2).
owns(xyz, w3).

weapon(X) :- nuclear_warhead(X).
sells(rajiv, X, xyz) :- nuclear_warhead(X), owns(xyz, X).
sells(sita, X, abc) :- nuclear_warhead(X), owns(abc, X).
criminal(P) :- indian(P), weapon(Q), enemy(R, india), sells(P, Q, R).
trader(P) :- sells(P, X, R), enemy(R, india).
patriot(P) :- indian(P), \+ criminal(P).
has_weapon(R) :- owns(R, X), weapon(X).
international_dealer(P) :- sells(P, X, R), sells(P, Y, R2), R \= R2.

?- criminal(rajiv).
?- criminal(sita).
?- patriot(rajiv).
?- patriot(sita).
?- trader(rajiv).
?- has_weapon(xyz).
?- has_weapon(abc).
?- international_dealer(rajiv).
?- international_dealer(sita).

% Input: indian(rajiv), indian(sita), enemy(xyz, india), enemy(abc, india), nuclear_warhead(w1), nuclear_warhead(w2), nuclear_warhead(w3), owns(xyz, w1), owns(abc, w2), owns(xyz, w3)

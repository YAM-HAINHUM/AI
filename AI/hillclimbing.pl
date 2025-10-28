initial_state(State) :-
    State = [1, 2, 3, 4].

evaluate(State, Value) :-
    sum_list(State, Value).

generate_neighbor(State, Neighbor) :-
    select(X, State, Rest),
    member(Y, [1, 2, 3, 4]),
    X \= Y,
    permutation([Y|Rest], Neighbor).

hill_climb(State, BestState) :-
    initial_state(CurrentState),
    hill_climb(CurrentState, 0, BestState).

hill_climb(State, _, State) :-
    evaluate(State, Value),
    \+ generate_neighbor(State, _),
    write('Optimal solution found: '), write(State), write(' with value '), write(Value), nl.

hill_climb(State, PrevValue, BestState) :-
    evaluate(State, Value),
    write('Current state: '), write(State), write(' with value '), write(Value), nl,
    generate_neighbor(State, Neighbor),
    evaluate(Neighbor, NeighborValue),
    (NeighborValue > Value ->
        write('Found better neighbor: '), write(Neighbor), write(' with value '), write(NeighborValue), nl,
        hill_climb(Neighbor, Value, BestState)
    ;
        write('No better neighbors, stopping.'), nl,
        BestState = State
    ).

% Final comment:
% Run the program using the query:
% ?- hill_climb(_, BestState).
% It will display the step-by-step hill climbing process and final optimal value.

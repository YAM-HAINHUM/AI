initial_state([on(a, table), on(b, table), on(c, a)]).
goal_state([on(a, b), on(b, table), on(c, table)]).

move(State, pickup(Block, From), NewState) :-
    member(on(Block, From), State),
    clear(Block, State),
    select(on(Block, From), State, TempState),
    append([holding(Block)], TempState, NewState).

move(State, putdown(Block, To), NewState) :-
    member(holding(Block), State),
    clear(To, State),
    select(holding(Block), State, TempState),
    append([on(Block, To)], TempState, NewState).

clear(Block, State) :-
    \+ member(on(_, Block), State).

dfs(State, Goal, _, []) :- subset(Goal, State).
dfs(State, Goal, Visited, [Action | Plan]) :-
    move(State, Action, NewState),
    \+ member(NewState, Visited),
    dfs(NewState, Goal, [NewState | Visited], Plan).

plan(Plan) :-
    initial_state(InitialState),
    goal_state(GoalState),
    dfs(InitialState, GoalState, [InitialState], Plan).

% Input: initial_state([on(a, table), on(b, table), on(c, a)]), goal_state([on(a, b), on(b, table), on(c, table)])

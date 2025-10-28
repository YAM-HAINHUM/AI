edge(a, b).
edge(a, c).
edge(a, d).
edge(b, e).
edge(b, f).
edge(c, g).
edge(c, h).
edge(d, i).
edge(d, j).
edge(e, k).
edge(f, l).
edge(g, m).
edge(h, n).
edge(i, o).
edge(j, p).

dfs(Start, End, Path) :-
    dfs_helper(Start, End, [], Path).
dfs_helper(Node, Node, Visited, [Node|Visited]).
dfs_helper(Current, End, Visited, Path) :-
    edge(Current, Next),
    \+ member(Next, Visited),
    dfs_helper(Next, End, [Current|Visited], Path).
dfs_start(Start, End) :-
    dfs(Start, End, Path),
    reverse(Path, PathReversed),
    format("DFS path from ~w to ~w: ~w", [Start, End, PathReversed]).

% Input:
% ?- dfs_start(a, l).
% ?- dfs_start(a, p).
% ?- dfs_start(a, m).
% ?- dfs_start(a, n).

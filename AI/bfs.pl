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

bfs(Start, Goal) :-
    bfs_queue([[Start]], Goal).
bfs_queue([[Goal|Path]|_], Goal) :-
    reverse([Goal|Path], Solution),
    write('Solution: '), write(Solution), nl.
bfs_queue([Path|Paths], Goal) :-
    extend(Path, NewPaths),
    append(Paths, NewPaths, UpdatedPaths),
    bfs_queue(UpdatedPaths, Goal).
extend([Node|Path], NewPaths) :-
    findall([NewNode, Node|Path],
            (edge(Node, NewNode), \+ member(NewNode, [Node|Path])),
            NewPaths),
    !.
extend(_, []).

% Input:
% ?- bfs(a, l).
% ?- bfs(a, p).
% ?- bfs(a, m).
% ?- bfs(a, n).

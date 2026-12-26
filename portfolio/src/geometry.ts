export type Point = [number, number];

/** Draws a polyline with rounded corners. */
export function toPath(points: Point[], r: number): string {
    const f = (n: number) => n.toFixed(1);
    const towards = ([x, y]: Point, [tx, ty]: Point) => {
        const len = Math.hypot(tx - x, ty - y);
        const k = Math.min(r, len / 2) / len;
        return `${f(x + (tx - x) * k)} ${f(y + (ty - y) * k)}`;
    };
    const corners = points
        .slice(1, -1)
        .map(
            (p, i) =>
                `L${towards(p, points[i])}Q${f(p[0])} ${f(p[1])} ${towards(p, points[i + 2])}`,
        );
    const [start, end] = [points[0], points[points.length - 1]];
    return `M${f(start[0])} ${f(start[1])}${corners.join('')}L${f(end[0])} ${f(end[1])}`;
}

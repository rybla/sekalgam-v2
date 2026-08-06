export const do_ = <A>(k: () => A): A => k();

export type Output<A> = A extends (...args: infer _) => infer B ? B : never;

/**
 * Exhaustively switch on a discriminated union.
 * @param o input, which is an object with at least the discriminant key as a field
 * @param key discriminant key of input
 * @param cases case handlers for each variant of the discriminant
 * @returns result of invoking the corresponding case handler on the input
 */
export function switchDiscriminatedUnion<
  K extends PropertyKey,
  U extends { [k in K]: PropertyKey },
  C extends { [V in U[K]]: (variant: Extract<U, Record<K, V>>) => unknown },
>(o: U, key: K, cases: C): ReturnType<C[U[K]]> {
  const discriminantValue = o[key];
  const handler = cases[discriminantValue];
  // @ts-expect-error -- TypeScript is not expressive enough to handle this.
  return handler(o);
}

/**
 * Exhaustively switch on an enum, which is a union of literal string types.
 * @param e enum
 * @param cases cases to handle of enum
 * @returns evaluation of matched case
 */
export function switchEnum<
  E extends string,
  C extends { [V in E]: () => unknown },
>(e: E, cases: C): C[E] extends () => infer B ? B : never {
  // @ts-expect-error -- TypeScript is insufficient to express this.
  return cases[e]();
}

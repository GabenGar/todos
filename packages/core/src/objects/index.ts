export function addValueToObject<ObjectType extends object>(
  object: ObjectType,
  key: keyof ObjectType,
  value: ObjectType[keyof ObjectType],
): void {
  const oldValue = object[key];

  if (oldValue === undefined || oldValue === null) {
    object[key] = value

    return
  }

  if (Array.isArray(oldValue)) {
    oldValue.push(value)

    return
  }

  // @ts-expect-error too much of a hassle
  object[key] = [oldValue, value]
}

type AnyConstructor<T extends object = object> = abstract new (
  ...args: any[]
) => T;

/**
 * Recursively freezes an object and all of its nested object properties.
 * Uses a seen set to safely handle circular references.
 */
function deepFreeze<T>(value: T, seen = new WeakSet<object>()): T {
  if (value === null || typeof value !== "object") {
    return value;
  }

  const objectValue = value as object;

  if (seen.has(objectValue) || Object.isFrozen(objectValue)) {
    return value;
  }

  seen.add(objectValue);

  for (const key of Reflect.ownKeys(objectValue)) {
    const descriptor = Object.getOwnPropertyDescriptor(objectValue, key);

    if (descriptor && "value" in descriptor) {
      deepFreeze(descriptor.value, seen);
    }
  }

  return Object.freeze(objectValue) as T;
}

/**
 * Class decorator that deep-freezes instances after construction,
 * making the whole object graph rooted at the instance immutable.
 */
export function Immutable<T extends AnyConstructor>(target: T): T {
  abstract class ImmutableClass extends (target as AnyConstructor<object>) {
    constructor(...args: any[]) {
      super(...args);
      deepFreeze(this);
    }
  }

  Object.defineProperty(ImmutableClass, "name", {
    value: target.name,
    configurable: true,
  });

  return ImmutableClass as unknown as T;
}

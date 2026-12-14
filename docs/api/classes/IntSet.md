[**@isdk/ai-tool**](../README.md)

***

[@isdk/ai-tool](../globals.md) / IntSet

# Class: IntSet

Defined in: @isdk/util/dist/index.d.ts:805

Represents a set of non-negative integers using a bit field.

Each bit in the internal bit field represents an integer starting from 0:
bit 0 represents integer 0, bit 1 represents integer 1, and so on.
This provides extremely compact storage and O(1) add/has/delete operations.

## Example

```ts
const set = new IntSet();
set.add(0).add(2).add(5);
console.log(set.has(2)); // true
console.log(set.has(3)); // false
set.delete(2);
console.log(set.has(2)); // false
```

## Constructors

### Constructor

> **new IntSet**(`bitField?`): `IntSet`

Defined in: @isdk/util/dist/index.d.ts:855

Creates a new IntSet instance.

#### Parameters

##### bitField?

`number`

Initial bit field value. Defaults to 0 (empty set).

#### Returns

`IntSet`

## Methods

### add()

> **add**(`flag`): `this`

Defined in: @isdk/util/dist/index.d.ts:862

Adds an element to the set.

#### Parameters

##### flag

`number`

The flag value representing the bit position to set.
             Note: the flag value 0 represents the 0th bit, and so on.

#### Returns

`this`

***

### clear()

> **clear**(): `this`

Defined in: @isdk/util/dist/index.d.ts:879

Clears all elements from the set.

#### Returns

`this`

***

### delete()

> **delete**(`flag`): `this`

Defined in: @isdk/util/dist/index.d.ts:868

Removes an element from the set.

#### Parameters

##### flag

`number`

The flag value representing the bit position to set. 0 represents the 0th bit

#### Returns

`this`

***

### has()

> **has**(`flag`): `boolean`

Defined in: @isdk/util/dist/index.d.ts:875

Determines whether an element is in the set.

#### Parameters

##### flag

`number`

The flag value representing the bit position to set. 0 represents the 0th bit

#### Returns

`boolean`

true if the element is in the set; otherwise, false.

***

### toJSON()

> **toJSON**(): `number`

Defined in: @isdk/util/dist/index.d.ts:894

Returns the bit field value for JSON serialization.

#### Returns

`number`

The internal bit field number.

***

### toString()

> **toString**(): `string`

Defined in: @isdk/util/dist/index.d.ts:889

Returns the string representation of the bit field.

#### Returns

`string`

The bit field value as a decimal string.

***

### valueOf()

> **valueOf**(): `number`

Defined in: @isdk/util/dist/index.d.ts:884

Returns the raw bit field value.

#### Returns

`number`

The internal bit field number.

***

### add()

> `static` **add**(`bitField`, `flag`): `number`

Defined in: @isdk/util/dist/index.d.ts:835

Adds a flag to the given bit field and returns the new bit field.

#### Parameters

##### bitField

`number`

The original bit field.

##### flag

`number`

The flag value representing the bit position to set.

#### Returns

`number`

The new bit field with the flag set.

#### Example

```ts
const bits = IntSet.add(0, 3);
console.log(bits.toString(2)); // '1000' (bit 3 set)
```

***

### delete()

> `static` **delete**(`bitField`, `flag`): `number`

Defined in: @isdk/util/dist/index.d.ts:850

Removes a flag from the given bit field and returns the new bit field.

#### Parameters

##### bitField

`number`

The original bit field.

##### flag

`number`

The flag value representing the bit position to clear.

#### Returns

`number`

The new bit field with the flag cleared.

#### Example

```ts
const bits = 0b10101;
const cleared = IntSet.delete(bits, 2);
console.log(cleared.toString(2)); // '10001' (bit 2 cleared)
```

***

### has()

> `static` **has**(`bitField`, `flag`): `boolean`

Defined in: @isdk/util/dist/index.d.ts:821

Checks whether a specific flag is set in the given bit field.

#### Parameters

##### bitField

`number`

The bit field to check.

##### flag

`number`

The flag value representing the bit position (0 = bit 0, 1 = bit 1, etc.).

#### Returns

`boolean`

`true` if the flag is set, `false` otherwise.

#### Example

```ts
const bits = 0b10101; // flags 0, 2, 4 are set
console.log(IntSet.has(bits, 2)); // true
console.log(IntSet.has(bits, 3)); // false
```

import { describe, it, expect } from 'vitest';
import { parseObjectArguments, parseCommand } from './index';
import { CMD_ARG_PROCESSOR_RESULT } from './types';

describe('New Logic Implementation', () => {
  describe('idAsName and Simplification', () => {
    it('should map positional identifier to name and simplify to single value', async () => {
      const scope = { user: 'John' };
      // user is an identifier, so it maps to 0: 'John' and user: 'John'
      // Since they are equal and there are only 2 entries, it simplifies to 'John'
      const result = await parseObjectArguments('user', scope);
      expect(result).toBe('John');
    });

    it('should NOT map if idAsName is false', async () => {
      const scope = { user: 'John' };
      const result = await parseObjectArguments('user', scope, { idAsName: false });
      // Only positional 0 exists
      expect(result).toBe('John');
      // If we use simplify=false to see the structure:
      const raw = await parseObjectArguments('user', scope, { idAsName: false, simplify: false });
      expect(raw).toEqual({ 0: 'John' });
    });
  });

  describe('namedExcludePositional', () => {
    it('should NOT count named arguments in positional index', async () => {
      const result = await parseObjectArguments('k1="v1", "pos1"', undefined, { namedExcludePositional: true, simplify: false });
      expect(result).toEqual({ k1: 'v1', 0: 'pos1' });
    });

    it('should count named arguments if namedExcludePositional is false', async () => {
      const result = await parseObjectArguments('k1="v1", "pos1"', undefined, { namedExcludePositional: false, simplify: false });
      // k1 is at index 0, pos1 is at index 1
      expect(result).toEqual({ k1: 'v1', 0: 'v1', 1: 'pos1' });
    });
  });

  describe('preserveUnresolvedName', () => {
    it('should return undefined for unresolved name by default', async () => {
      const result = await parseObjectArguments('noSuchValue');
      expect(result).toBeUndefined();
    });

    it('should return raw string for unresolved name if preserveUnresolvedName is true', async () => {
      const result = await parseObjectArguments('noSuchValue', undefined, { preserveUnresolvedName: true });
      expect(result).toBe('noSuchValue');
    });

    it('should handle complex unresolved expressions', async () => {
      const result = await parseObjectArguments('foo - bar', undefined, { preserveUnresolvedName: true });
      expect(result).toBe('foo - bar');
    });

    it('should still evaluate valid expressions when others are unresolved', async () => {
      const scope = { a: 10 };
      const result = await parseObjectArguments('a + 5, unresolved', scope, { preserveUnresolvedName: true });
      // unresolved should NOT be in namedArgs via idAsName because it's an unresolved fallback
      // Since no named arguments exist, it simplifies to an array
      expect(result).toEqual([ 15, 'unresolved' ]);
    });

    it('should preserve the raw value of an unresolved named argument', async () => {
      expect(await parseObjectArguments('a=noSuchVar', undefined, { preserveUnresolvedName: true }))
        .toEqual({ a: 'noSuchVar' });
      expect(await parseObjectArguments('x=unresolved, y=2', undefined, { preserveUnresolvedName: true }))
        .toEqual({ x: 'unresolved', y: 2 });
    });

    it('should preserve unresolved path identifiers as their raw path', async () => {
      expect(await parseObjectArguments('user.name', undefined, { preserveUnresolvedName: true }))
        .toBe('user.name');
      expect(await parseObjectArguments('a=user.name.deep', {}, { preserveUnresolvedName: true }))
        .toEqual({ a: 'user.name.deep' });
    });

    it('should not auto-map an unresolved name via idAsName', async () => {
      const result = await parseObjectArguments('noSuchValue', undefined, {
        preserveUnresolvedName: true,
        simplify: { mode: 'map' }
      });
      expect(result).toEqual({ args: ['noSuchValue'], namedArgs: {} });

      const merged = await parseObjectArguments('noSuchValue', undefined, {
        preserveUnresolvedName: true,
        simplify: false
      });
      // Only the positional index is set; the 'noSuchValue' key must be absent
      expect(merged).toEqual({ 0: 'noSuchValue' });
      expect(merged.noSuchValue).toBeUndefined();
    });

    it('should preserve unresolved unicode identifiers', async () => {
      expect(await parseObjectArguments('$参数', undefined, { preserveUnresolvedName: true })).toBe('$参数');
      expect(await parseObjectArguments('中文', undefined, { preserveUnresolvedName: true })).toBe('中文');
      expect(await parseObjectArguments('a=中文', undefined, { preserveUnresolvedName: true })).toEqual({ a: '中文' });
    });

    it('should keep literals and quoted strings unaffected', async () => {
      const result = await parseObjectArguments('a="John Smith", b=123, c=true, d=null', undefined, { preserveUnresolvedName: true });
      expect(result).toEqual({ a: 'John Smith', b: 123, c: true, d: null });
    });

    it('should return undefined for an empty value even when preserveUnresolvedName is set', async () => {
      expect(await parseObjectArguments('a=', undefined, { preserveUnresolvedName: true })).toEqual({ a: undefined });
    });

    it('should not preserve names that exist in scope but hold undefined', async () => {
      // No ReferenceError is raised for a declared-but-undefined variable,
      // so the option does not turn it into its own name.
      expect(await parseObjectArguments('x', { x: undefined }, { preserveUnresolvedName: true })).toBeUndefined();
      expect(await parseObjectArguments('a.b', { a: { b: undefined } }, { preserveUnresolvedName: true })).toBeUndefined();
    });

    it('should fall back to the whole raw text when an unresolved name is nested in an expression', async () => {
      const result = await parseObjectArguments('a=[1, noSuch, 3], b={k: noSuch}, c=(1 + noSuch)', undefined, { preserveUnresolvedName: true });
      expect(result).toEqual({
        a: '[1, noSuch, 3]',
        b: '{k: noSuch}',
        c: '(1 + noSuch)'
      });
    });

    it('should let raiseReferenceError take precedence over preserveUnresolvedName', async () => {
      await expect(parseObjectArguments('notDefined', {}, { preserveUnresolvedName: true, raiseReferenceError: true }))
        .rejects.toThrow(ReferenceError);
      await expect(parseObjectArguments('notDefined', {}, { preserveUnresolvedName: true, raiseError: true }))
        .rejects.toThrow(ReferenceError);
    });

    it('should preserve the name when ReferenceError raising is explicitly disabled', async () => {
      const result = await parseObjectArguments('notDefined', {}, {
        preserveUnresolvedName: true,
        raiseError: true,
        raiseReferenceError: false
      });
      expect(result).toBe('notDefined');
    });

    it('should not affect flag parsing', async () => {
      const result = await parseObjectArguments('!debug, a=noSuch', undefined, {
        preserveUnresolvedName: true,
        flagPrefix: '!'
      });
      expect(result).toMatchObject({ a: 'noSuch' });
      expect(result.flags.debug).toBeTruthy();
    });
  });

  // Locks in the DEFAULT fallback rules of evaluateExpression when an argument
  // cannot be cast: invalid identifiers keep their raw text, valid identifiers
  // resolve to undefined, and raiseError turns every failure into a throw.
  describe('Evaluation failure fallback (default behavior)', () => {
    describe('Non-identifier text falls back to the raw string', () => {
      it('should keep unquoted text containing spaces or punctuation as-is', async () => {
        expect(await parseObjectArguments('John Smith')).toBe('John Smith');
        expect(await parseObjectArguments('a=hello world')).toEqual({ a: 'hello world' });
        expect(await parseObjectArguments('a=Mr. Smith')).toEqual({ a: 'Mr. Smith' });
        expect(await parseObjectArguments('a=100%')).toEqual({ a: '100%' });
        expect(await parseObjectArguments('a=50% off')).toEqual({ a: '50% off' });
      });

      it('should keep number-like and symbol-prefixed text as-is', async () => {
        expect(await parseObjectArguments('12abc')).toBe('12abc');
        expect(await parseObjectArguments('3.14.159')).toBe('3.14.159');
        // `!` / `#` are not flag prefixes here, so they stay part of the raw value
        expect(await parseObjectArguments('!notAFlag')).toBe('!notAFlag');
        expect(await parseObjectArguments('#tag')).toBe('#tag');
        expect(await parseObjectArguments(`O'Brien`)).toBe(`O'Brien`);
      });

      it('should keep syntactically invalid expressions as raw text', async () => {
        expect(await parseObjectArguments('foo(')).toBe('foo(');
        expect(await parseObjectArguments('1 +')).toBe('1 +');
        expect(await parseObjectArguments('{{x}}')).toBe('{{x}}');
        expect(await parseObjectArguments('a.b c')).toBe('a.b c');
        expect(await parseObjectArguments('a=John Smith')).toEqual({ a: 'John Smith' });
      });

      it('should keep the raw text when evaluation throws a non-ReferenceError', async () => {
        expect(await parseObjectArguments('a=null.x')).toEqual({ a: 'null.x' });
        expect(await parseObjectArguments('a=undefined.x')).toEqual({ a: 'undefined.x' });
        expect(await parseObjectArguments('a=(2).foo()')).toEqual({ a: '(2).foo()' });
        expect(await parseObjectArguments('a=new NoSuchCtor()')).toEqual({ a: 'new NoSuchCtor()' });
      });

      it('should unquote a quoted value, and keep it raw if unquoting also fails', async () => {
        // isQuoted matches, but the unescape step fails -> substring fallback
        expect(await parseObjectArguments('"a" "b"')).toBe('a" "b');
        // Unterminated quote is not quoted at all -> stays raw including the quote
        expect(await parseObjectArguments('"hello')).toBe('"hello');
        expect(await parseObjectArguments('a="unterminated')).toEqual({ a: '"unterminated' });
      });
    });

    describe('Valid identifiers and paths resolve to undefined', () => {
      it('should return undefined for an unresolved identifier', async () => {
        expect(await parseObjectArguments('noSuchValue')).toBeUndefined();
        expect(await parseObjectArguments('user.name')).toBeUndefined();
      });

      it('should set the named argument to undefined, not drop it', async () => {
        const result = await parseObjectArguments('a=undefinedVar', undefined, { simplify: false });
        expect(Object.keys(result)).toEqual(['a']);
        expect(result.a).toBeUndefined();
        expect(await parseObjectArguments('a=user.name')).toEqual({ a: undefined });
        expect(await parseObjectArguments('a=_x.y')).toEqual({ a: undefined });
      });

      it('should treat unicode and $ prefixed names as valid identifiers', async () => {
        expect(await parseObjectArguments('$参数')).toBeUndefined();
        expect(await parseObjectArguments('中文')).toBeUndefined();
        expect(await parseObjectArguments('_x')).toBeUndefined();
        expect(await parseObjectArguments('$x')).toBeUndefined();
      });

      it('should treat a flag-prefixed name as an identifier only when flagPrefix is set', async () => {
        // With `!` registered as a flag prefix, isIdentifier() strips it and the
        // value is considered an (unresolved) identifier -> undefined
        expect(await parseObjectArguments('a=!notAFlag', undefined, { flagPrefix: '!' })).toEqual({ a: undefined });
        // Without the prefix registered, `!notAFlag` is invalid text -> raw string
        expect(await parseObjectArguments('a=!notAFlag')).toEqual({ a: '!notAFlag' });
      });

      it('should return undefined for an empty value', async () => {
        const result = await parseObjectArguments('a=, b=2');
        expect(result.a).toBeUndefined();
        expect(result.b).toBe(2);
        expect(await parseObjectArguments('  ')).toBeUndefined();
      });
    });

    describe('raiseError turns failures into throws', () => {
      it('should throw SyntaxError for invalid expressions', async () => {
        await expect(parseObjectArguments('a=John Smith', undefined, { raiseError: true })).rejects.toThrow(SyntaxError);
        await expect(parseObjectArguments('1 + (2', undefined, { raiseError: true })).rejects.toThrow(SyntaxError);
        await expect(parseObjectArguments('a="hello', undefined, { raiseError: true })).rejects.toThrow(SyntaxError);
      });

      it('should throw ReferenceError for unresolved identifiers', async () => {
        await expect(parseObjectArguments('notDefined', {}, { raiseError: true })).rejects.toThrow(ReferenceError);
      });

      it('should throw other evaluation errors', async () => {
        await expect(parseObjectArguments('a=null.x', undefined, { raiseError: true })).rejects.toThrow(TypeError);
      });

      it('should swallow only ReferenceErrors when raiseReferenceError is false', async () => {
        const opts = { raiseError: true, raiseReferenceError: false };
        expect(await parseObjectArguments('notDefined', {}, opts)).toBeUndefined();
        await expect(parseObjectArguments('a=John Smith', {}, opts)).rejects.toThrow(SyntaxError);
        await expect(parseObjectArguments('a=null.x', {}, opts)).rejects.toThrow(TypeError);
      });
    });
  });

  describe('Symbol Protocol for Processors', () => {
    it('should handle CMD_ARG_PROCESSOR_RESULT with [value, name]', async () => {
      const mockProcessor = async (ctx: any) => {
        return {
          [CMD_ARG_PROCESSOR_RESULT]: ['customValue', 'customKey']
        };
      };
      // 'anything' is an ID, but since processor suggests 'customKey', it should skip idAsName
      const result = await parseObjectArguments('anything', undefined, { argProcessor: mockProcessor, simplify: false });
      expect(result).toEqual({ customKey: undefined });
      expect(result.anything).toBeUndefined(); // Verification of priority
    });

    it('should handle CMD_ARG_PROCESSOR_RESULT with [value, name] with preserveUnresolvedName', async () => {
      const mockProcessor = async (ctx: any) => {
        return {
          [CMD_ARG_PROCESSOR_RESULT]: ['customValue', 'customKey']
        };
      };
      // 'anything' is an ID, but since processor suggests 'customKey', it should skip idAsName
      const result = await parseObjectArguments('anything', undefined, { argProcessor: mockProcessor, simplify: false, preserveUnresolvedName: true });
      expect(result).toEqual({ customKey: 'customValue' });
      expect(result.anything).toBeUndefined(); // Verification of priority
    });
  });

  describe('Strict simplifyResult', () => {
    it('should simplify {0: val, key: val} to val', async () => {
      const result = await parseObjectArguments('age', { age: 25 });
      expect(result).toBe(25);
    });

    it('should NOT simplify if values are different', async () => {
      // Different named arguments should not be simplified to single value
      const result = await parseObjectArguments('k1=1, k2=2', undefined, { simplify: true });
      expect(result).toEqual({ k1: 1, k2: 2 });
    });

    it('should NOT simplify if positional and named values are different', async () => {
      // Positional 0 is 10, but name "age" is 20 -> Not simplified
      const result = await parseObjectArguments('10, age=20', undefined, { simplify: true });
      expect(result).toEqual({ 0: 10, age: 20 });
    });

    it('should NOT simplify if there are more than 2 entries', async () => {
      const result = await parseObjectArguments('age, name="John"', { age: 25 });
      // { 0: 25, age: 25, name: 'John' } -> 3 entries
      expect(result).toEqual({ 0: 25, age: 25, name: 'John' });
    });
  });

  describe('String Unquoting and Escaping', () => {
    it('should handle escaped quotes in strings', async () => {
      const result = await parseObjectArguments('"a "quoted" s"');
      expect(result).toBe('a "quoted" s');
    });

    it('should handle backslashes in strings', async () => {
      const result = await parseObjectArguments('"c:\windows"');
      expect(result).toBe('c:\windows');
    });
  });
});

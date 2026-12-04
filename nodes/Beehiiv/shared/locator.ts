export function locatorValue(value: unknown): string {
   if (typeof value === 'string') {
      return value;
   }

   if (value && typeof value === 'object' && 'value' in value) {
      return typeof value.value === 'string' ? value.value : '';
   }

   return '';
}

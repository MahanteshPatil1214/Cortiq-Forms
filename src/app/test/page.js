import { supabase } from '../../lib/supabase'

export const dynamic = 'force-dynamic'

export default async function TestPage() {
  const { error } = await supabase.from('forms').select('*')

  return (
    <main>
      <p>{error ? error.message : 'Connected'}</p>
    </main>
  )
}

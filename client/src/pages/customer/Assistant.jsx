import ChatBot from '../../components/public/ChatBot'

export default function Assistant() {
  return (
    <div className="space-y-5">
      <h1 className="text-xl font-bold">Health Assistant</h1>
      <ChatBot bookPath="/customer/book" />
    </div>
  )
}

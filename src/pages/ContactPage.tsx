import { useState } from 'react';
import { toast } from 'sonner';

const ContactPage = () => {
  const [name, setName] = useState('');
  const [email, setEmail] = useState('');
  const [message, setMessage] = useState('');

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!name || !email || !message) {
      toast.error('Please fill in all fields.');
      return;
    }
    
    const promise = () => new Promise((resolve) => setTimeout(() => resolve({ name }), 2000));

    toast.promise(promise(), {
      loading: 'Sending your message...',
      success: (data) => {
        setName('');
        setEmail('');
        setMessage('');
        return `Thank you for your message, ${(data as {name: string}).name}! We will get back to you shortly.`;
      },
      error: 'Failed to send message. Please try again later.',
    });
  };

  return (
    <div className="max-w-4xl mx-auto px-4 py-16">
      <div className="text-center">
        <h1 className="text-4xl font-bold mb-2">Get In Touch</h1>
        <p className="text-lg text-gray-600 dark:text-gray-400">I'd love to hear from you. Whether you have a question about my work or a project proposal.</p>
      </div>
      <div className="mt-12 grid grid-cols-1 md:grid-cols-2 gap-12">
        <form onSubmit={handleSubmit} className="space-y-6">
          <div>
            <label htmlFor="name" className="block text-sm font-medium text-gray-700 dark:text-gray-300">Full Name</label>
            <input type="text" id="name" value={name} onChange={(e) => setName(e.target.value)} className="mt-1 block w-full bg-white dark:bg-gray-900 border border-gray-300 dark:border-gray-700 rounded-md shadow-sm py-2 px-3 focus:outline-none focus:ring-gray-500 focus:border-gray-500" />
          </div>
          <div>
            <label htmlFor="email" className="block text-sm font-medium text-gray-700 dark:text-gray-300">Email Address</label>
            <input type="email" id="email" value={email} onChange={(e) => setEmail(e.target.value)} className="mt-1 block w-full bg-white dark:bg-gray-900 border border-gray-300 dark:border-gray-700 rounded-md shadow-sm py-2 px-3 focus:outline-none focus:ring-gray-500 focus:border-gray-500" />
          </div>
          <div>
            <label htmlFor="message" className="block text-sm font-medium text-gray-700 dark:text-gray-300">Message</label>
            <textarea id="message" value={message} onChange={(e) => setMessage(e.target.value)} rows={4} className="mt-1 block w-full bg-white dark:bg-gray-900 border border-gray-300 dark:border-gray-700 rounded-md shadow-sm py-2 px-3 focus:outline-none focus:ring-gray-500 focus:border-gray-500"></textarea>
          </div>
          <div>
            <button type="submit" className="w-full bg-gray-800 text-white py-3 px-4 border border-transparent rounded-md shadow-sm hover:bg-gray-900 dark:bg-gray-200 dark:text-gray-900 dark:hover:bg-white focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-gray-500 transition-colors">Send Message</button>
          </div>
        </form>
        <div className="space-y-6 text-lg">
          <div>
            <h3 className="text-xl font-semibold">Contact Information</h3>
            <p className="text-gray-600 dark:text-gray-400 mt-2">You can reach out to me via email or phone.</p>
            <div className="mt-4 space-y-2">
              <p><strong>Email:</strong> jelani.okoro@sanaastudios.com</p>
              <p><strong>Phone:</strong> +254 712 345 678</p>
            </div>
          </div>
          <div>
            <h3 className="text-xl font-semibold">Studio Address</h3>
            <p className="text-gray-600 dark:text-gray-400 mt-2">Sanaa Studios<br/>123 Artsy Lane<br/>Westlands, Nairobi, Kenya</p>
          </div>
        </div>
      </div>
    </div>
  );
};

export default ContactPage;

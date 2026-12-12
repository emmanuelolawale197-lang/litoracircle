export const servicePackages = [
  { name: 'Basic', price: '$100 USD', included: ['Custom written editorial feature about the author and book', 'Dedicated website press page'], usaWire: false, graphics: false, ein: false, report: false },
  { name: 'Standard', price: '$200 USD', included: ['Everything in Basic', 'Publication on USA Wire', 'Shareable graphics'], usaWire: true, graphics: true, ein: false, report: false },
  { name: 'Premium', price: '$350 USD', included: ['Everything in Standard', 'EIN Presswire distribution', 'Distribution report'], usaWire: true, graphics: true, ein: true, report: true },
]
export const previewTerms = {
  includes: 'Email interview prompts or a 15-minute voice session, writing the feature, and a layout preview. No payment details required.',
  payment: 'Payment is required only after the author reviews and approves the finished draft in writing and agrees to the terms.',
  decline: 'If the author declines, nothing is published, nothing is charged, files are deleted, and no further follow-up occurs unless requested.',
  disclosure: 'USA Wire and EIN Presswire are independent paid distribution services. There are no guaranteed sales, reviews, rankings, indexing or search visibility. No subscriptions or automatic renewals.',
}

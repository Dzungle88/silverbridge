// ===============================================
// SCRIPT TẠO DỮ LIỆU MẪU
// ===============================================
// Hướng dẫn sử dụng:
// 1. Mở website: http://localhost:5173
// 2. Nhấn F12 để mở Console
// 3. Copy toàn bộ code này
// 4. Paste vào Console và nhấn Enter
// 5. Refresh trang để xem dữ liệu mẫu!
// ===============================================

const sampleArticles = [
  {
    id: '1',
    title: '10 Bí quyết khởi nghiệp thành công trong năm 2026',
    excerpt: 'Khám phá những chiến lược quan trọng giúp startup của bạn vượt qua những thử thách ban đầu và phát triển bền vững.',
    content: `
      <h2>1. Xác định rõ vấn đề cần giải quyết</h2>
      <p>Startup thành công luôn bắt đầu từ việc giải quyết một vấn đề thực sự. Đừng chỉ tạo ra sản phẩm vì công nghệ mới, hãy tập trung vào nhu cầu thực tế của khách hàng.</p>
      
      <h2>2. Xây dựng đội ngũ mạnh</h2>
      <p>Người sáng lập có thể có ý tưởng tuyệt vời, nhưng thành công đến từ đội ngũ. Tìm những người có kỹ năng bổ trợ, chia sẻ tầm nhìn và cam kết dài hạn.</p>
      
      <h2>3. Tập trung vào khách hàng</h2>
      <p>Lắng nghe feedback, điều chỉnh sản phẩm theo nhu cầu thực tế. Khách hàng là người quyết định thành công của bạn.</p>
      
      <h2>4. Quản lý tài chính thông minh</h2>
      <p>Burn rate là kẻ thù số 1 của startup. Hãy chi tiêu khôn ngoan, tập trung vào các hoạt động tạo giá trị thực sự.</p>
      
      <h2>5. Xây dựng MVP nhanh chóng</h2>
      <p>Đừng chờ đợi sản phẩm hoàn hảo. Tung ra MVP để kiểm chứng giả thuyết và học hỏi từ thị trường thực tế.</p>
    `,
    category: 'Khởi nghiệp',
    author: 'Nguyễn Văn Minh',
    image: 'https://images.unsplash.com/photo-1559136555-9303baea8ebd?w=800',
    published: true,
    createdAt: '2026-04-01T10:00:00.000Z',
    readTime: '8'
  },
  {
    id: '2',
    title: 'Xu hướng đầu tư công nghệ nổi bật trong Q2/2026',
    excerpt: 'Phân tích sâu về các lĩnh vực công nghệ đang thu hút vốn đầu tư mạnh mẽ nhất và cơ hội cho các nhà đầu tư.',
    content: `
      <h2>AI và Machine Learning tiếp tục dẫn đầu</h2>
      <p>Trí tuệ nhân tạo vẫn là lĩnh vực hot nhất, với các ứng dụng trong healthcare, fintech và automation thu hút hàng tỷ USD đầu tư.</p>
      
      <h2>Green Tech - Công nghệ xanh đang lên</h2>
      <p>Với áp lực về biến đổi khí hậu, các startup về năng lượng tái tạo, carbon capture và sustainable tech đang được quan tâm đặc biệt.</p>
      
      <h2>Web3 và Blockchain</h2>
      <p>Sau giai đoạn điều chỉnh, thị trường Web3 đang trở lại với các ứng dụng thực tế hơn, đặc biệt trong DeFi và NFT utility.</p>
      
      <h2>Healthtech và Biotech</h2>
      <p>Công nghệ y tế tiếp tục thu hút đầu tư lớn, đặc biệt các giải pháp telemedicine và personalized medicine.</p>
    `,
    category: 'Đầu tư',
    author: 'Trần Thị Hương',
    image: 'https://images.unsplash.com/photo-1460925895917-afdab827c52f?w=800',
    published: true,
    createdAt: '2026-03-28T14:30:00.000Z',
    readTime: '6'
  },
  {
    id: '3',
    title: 'Growth Hacking: Chiến lược tăng trưởng x10 cho startup',
    excerpt: 'Tìm hiểu các kỹ thuật growth hacking được áp dụng bởi các unicorn hàng đầu để scale nhanh chóng.',
    content: `
      <h2>Growth Hacking là gì?</h2>
      <p>Growth hacking là sự kết hợp giữa marketing, data analytics và product development để tạo ra tăng trưởng nhanh chóng với chi phí thấp.</p>
      
      <h2>Viral Loop - Vòng lặp lan truyền</h2>
      <p>Xây dựng cơ chế khuyến khích người dùng hiện tại mời thêm người dùng mới. Dropbox đã tăng trưởng 3900% nhờ chương trình referral.</p>
      
      <h2>Product-Led Growth</h2>
      <p>Để sản phẩm tự bán chính nó. Tập trung vào UX tuyệt vời, freemium model và value-driven onboarding.</p>
      
      <h2>Content Marketing với SEO</h2>
      <p>Tạo nội dung giá trị, tối ưu SEO để thu hút organic traffic - kênh marketing chi phí thấp nhất lâu dài.</p>
      
      <h2>A/B Testing liên tục</h2>
      <p>Test mọi thứ: landing page, email subject, CTA button. Cải thiện conversion rate 1% mỗi tuần = tăng trưởng khủng trong 1 năm.</p>
    `,
    category: 'Marketing',
    author: 'Lê Hoàng Nam',
    image: 'https://images.unsplash.com/photo-1551288049-bebda4e38f71?w=800',
    published: true,
    createdAt: '2026-03-25T09:15:00.000Z',
    readTime: '7'
  },
  {
    id: '4',
    title: 'Quản lý team remote hiệu quả: Kinh nghiệm từ các CEO',
    excerpt: 'Những bài học quý giá từ các CEO đã xây dựng và quản lý đội ngũ làm việc từ xa thành công.',
    content: `
      <h2>Communication là nền tảng</h2>
      <p>Over-communicate là điều cần thiết khi làm việc remote. Sử dụng Slack, Notion, và video call thường xuyên để đảm bảo ai cũng aligned.</p>
      
      <h2>Async work - Làm việc bất đồng bộ</h2>
      <p>Không cần phải online cùng lúc. Tài liệu hóa mọi thứ, sử dụng tools như Loom để ghi lại meetings.</p>
      
      <h2>Trust và Accountability</h2>
      <p>Đo lường output chứ không phải hours. Tin tưởng team và tạo accountability thông qua OKRs rõ ràng.</p>
      
      <h2>Culture Building</h2>
      <p>Tạo văn hóa dù không cùng văn phòng: virtual coffee, team building online, celebration của những chiến thắng nhỏ.</p>
    `,
    category: 'Quản lý',
    author: 'Phạm Thị Mai',
    image: 'https://images.unsplash.com/photo-1522071820081-009f0129c71c?w=800',
    published: true,
    createdAt: '2026-03-20T16:45:00.000Z',
    readTime: '5'
  },
  {
    id: '5',
    title: 'AI trong kinh doanh: Từ hype đến thực tế ứng dụng',
    excerpt: 'Phân tích các use case AI thực tế đang tạo ra giá trị cho doanh nghiệp, không còn là concept xa vời.',
    content: `
      <h2>AI Customer Service</h2>
      <p>Chatbots thông minh giờ đây có thể xử lý 80% câu hỏi khách hàng, tiết kiệm chi phí và tăng satisfaction.</p>
      
      <h2>Predictive Analytics</h2>
      <p>Dự đoán hành vi khách hàng, forecast doanh số, optimize pricing - AI đang thay đổi cách ra quyết định.</p>
      
      <h2>Automation & RPA</h2>
      <p>Tự động hóa các tác vụ lặp đi lặp lại: data entry, invoice processing, report generation.</p>
      
      <h2>Personalization ở quy mô lớn</h2>
      <p>AI cho phép cá nhân hóa trải nghiệm cho từng khách hàng ở scale - điều không thể với nhân lực.</p>
    `,
    category: 'Xu hướng',
    author: 'Võ Minh Tuấn',
    image: 'https://images.unsplash.com/photo-1485827404703-89b55fcc595e?w=800',
    published: true,
    createdAt: '2026-03-15T11:20:00.000Z',
    readTime: '9'
  },
  {
    id: '6',
    title: 'Phỏng vấn CEO Startup tỷ đô: Hành trình từ garage đến unicorn',
    excerpt: 'Câu chuyện truyền cảm hứng từ người sáng lập đã đưa startup từ con số 0 lên định giá 1 tỷ USD.',
    content: `
      <h2>Khởi đầu từ một vấn đề cá nhân</h2>
      <p>"Tôi gặp vấn đề này mỗi ngày, và tôi biết hàng triệu người khác cũng vậy. Đó là lúc tôi quyết định build solution."</p>
      
      <h2>3 năm đầu khó khăn nhất</h2>
      <p>"Chúng tôi suýt phá sản 2 lần. Nhưng điều quan trọng là never give up và luôn lắng nghe khách hàng."</p>
      
      <h2>Turning point</h2>
      <p>"Khi có được product-market fit thực sự, mọi thứ bắt đầu scale. Từ đó chúng tôi growth 10x mỗi năm."</p>
      
      <h2>Lời khuyên cho founders mới</h2>
      <p>"Start small, think big. Focus on solving one problem really well. Đừng cố làm nhiều thứ cùng lúc."</p>
    `,
    category: 'Phỏng vấn',
    author: 'Đỗ Văn Hùng',
    image: 'https://images.unsplash.com/photo-1573496359142-b8d87734a5a2?w=800',
    published: true,
    createdAt: '2026-03-10T08:00:00.000Z',
    readTime: '12'
  }
];

// Lưu vào localStorage
localStorage.setItem('articles', JSON.stringify(sampleArticles));

console.log('✅ Đã tạo 6 bài viết mẫu thành công!');
console.log('🔄 Refresh trang để xem dữ liệu mới.');

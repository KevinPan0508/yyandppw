// ==================== 0. Supabase 90 天 Signed URL 設定 ====================
const PHOTO_URLS = {
    'p2-1': 'https://ectavmfbtqbjfchpfyfu.supabase.co/storage/v1/object/sign/christmas/photos/01.jpg?token=eyJraWQiOiIwOTFiY2NlNS0wNjZjLTRkOWYtYTM4Ni03NDc2Zjc5ZTQ4ZWYiLCJhbGciOiJFUzI1NiJ9.eyJ1cmwiOiJjaHJpc3RtYXMvcGhvdG9zLzAxLmpwZyIsInNjb3BlIjoiZG93bmxvYWQiLCJpYXQiOjE3OTc5MTY5MzYsImV4cCI6MTgwNTY5MjkzNn0.KgyZkbi1p2zru_0nYcQuSZDqd2PKIXQSbJuMonkBeLBO9e4qQuUFXQBMjeh9o-LHXkZxigiKkBiL94JUeICEVw',
    'p2-2': 'https://ectavmfbtqbjfchpfyfu.supabase.co/storage/v1/object/sign/christmas/photos/06.jpg?token=eyJraWQiOiIwOTFiY2NlNS0wNjZjLTRkOWYtYTM4Ni03NDc2Zjc5ZTQ4ZWYiLCJhbGciOiJFUzI1NiJ9.eyJ1cmwiOiJjaHJpc3RtYXMvcGhvdG9zLzA2LmpwZyIsInNjb3BlIjoiZG93bmxvYWQiLCJpYXQiOjE3OTc5MTY5MzYsImV4cCI6MTgwNTY5MjkzNn0.pzXnW-VIiq5CQF3Mrc0-dG_jT0bL3TINiNt60Dgc1EUSa0RIqq8-g8gy-mWyer84whMCC-IWBsqCzQpDgTHqwg',
    'p2-3': 'https://ectavmfbtqbjfchpfyfu.supabase.co/storage/v1/object/sign/christmas/photos/03.jpg?token=eyJraWQiOiIwOTFiY2NlNS0wNjZjLTRkOWYtYTM4Ni03NDc2Zjc5ZTQ4ZWYiLCJhbGciOiJFUzI1NiJ9.eyJ1cmwiOiJjaHJpc3RtYXMvcGhvdG9zLzAzLmpwZyIsInNjb3BlIjoiZG93bmxvYWQiLCJpYXQiOjE3OTc5MTY5MzYsImV4cCI6MTgwNTY5MjkzNn0.I41yPmdh4kzy5rNt-ubMXywI4CGm-oaXI-dTi1umVfFW5Gm21RCXbde3DgAN_ggF8NlKbnnZS3r5meCYQiXTIA',
    'p3-1': 'https://ectavmfbtqbjfchpfyfu.supabase.co/storage/v1/object/sign/christmas/photos/04.jpg?token=eyJraWQiOiIwOTFiY2NlNS0wNjZjLTRkOWYtYTM4Ni03NDc2Zjc5ZTQ4ZWYiLCJhbGciOiJFUzI1NiJ9.eyJ1cmwiOiJjaHJpc3RtYXMvcGhvdG9zLzA0LmpwZyIsInNjb3BlIjoiZG93bmxvYWQiLCJpYXQiOjE3OTc5MTY5MzYsImV4cCI6MTgwNTY5MjkzNn0.zT0RxqdziyomARjNTaaYRuVa7Axm6tLvKgP2wAaCCmARMPvONptVijrsjC0OrHViRYBst5L0KDcUxhp6xejMIQ',
    'p3-2': 'https://ectavmfbtqbjfchpfyfu.supabase.co/storage/v1/object/sign/christmas/photos/05.jpg?token=eyJraWQiOiIwOTFiY2NlNS0wNjZjLTRkOWYtYTM4Ni03NDc2Zjc5ZTQ4ZWYiLCJhbGciOiJFUzI1NiJ9.eyJ1cmwiOiJjaHJpc3RtYXMvcGhvdG9zLzA1LmpwZyIsInNjb3BlIjoiZG93bmxvYWQiLCJpYXQiOjE3OTc5MTY5MzYsImV4cCI6MTgwNTY5MjkzNn0.8ZYUWfYe9ox9DCn7qpQUmkzqX7vYUDbniMmFq2BItLW4OrfL7OfkWIVR-zOIXiel3j-okwLYIBGPx3oLrpZmpQ',
    'p4-1': 'https://ectavmfbtqbjfchpfyfu.supabase.co/storage/v1/object/sign/christmas/photos/07.jpg?token=eyJraWQiOiIwOTFiY2NlNS0wNjZjLTRkOWYtYTM4Ni03NDc2Zjc5ZTQ4ZWYiLCJhbGciOiJFUzI1NiJ9.eyJ1cmwiOiJjaHJpc3RtYXMvcGhvdG9zLzA3LmpwZyIsInNjb3BlIjoiZG93bmxvYWQiLCJpYXQiOjE3OTc5MjEwMTksImV4cCI6MTgwNTY5NzAxOX0.BUIbeweNZ3mXFk9RMjbYS9rY2DefQ0ES7-YI8EnUQ8fZD6TAvWMMtrD9A5M_G8joJlG8ONf3aUXuizHkHmW2uA',
    'p4-2': 'https://ectavmfbtqbjfchpfyfu.supabase.co/storage/v1/object/sign/christmas/photos/02.jpg?token=eyJraWQiOiIwOTFiY2NlNS0wNjZjLTRkOWYtYTM4Ni03NDc2Zjc5ZTQ4ZWYiLCJhbGciOiJFUzI1NiJ9.eyJ1cmwiOiJjaHJpc3RtYXMvcGhvdG9zLzAyLmpwZyIsInNjb3BlIjoiZG93bmxvYWQiLCJpYXQiOjE3OTc5MTY5MzYsImV4cCI6MTgwNTY5MjkzNn0.tCGyZQupoMZSNL2Q-C_dtPAGFpxUSy6BcJOOiMTcctrRAuQppg2Z3RYssjBQt46i3cG2X-B8AEAKgsV42go1Ug',
    'p4-3': 'https://ectavmfbtqbjfchpfyfu.supabase.co/storage/v1/object/sign/christmas/photos/09.jpg?token=eyJraWQiOiIwOTFiY2NlNS0wNjZjLTRkOWYtYTM4Ni03NDc2Zjc5ZTQ4ZWYiLCJhbGciOiJFUzI1NiJ9.eyJ1cmwiOiJjaHJpc3RtYXMvcGhvdG9zLzA5LmpwZyIsInNjb3BlIjoiZG93bmxvYWQiLCJpYXQiOjE3OTc5MjEwMTksImV4cCI6MTgwNTY5NzAxOX0.7sPvefuFEf3cR9yqCdDGhnMOhh-DYV2R8kOCHfcgiuCRqICBdcVw1rHlOEl5GeEc9DaaJFgRnQs0Os4QuDOdaQ',
    'p5-1': 'https://ectavmfbtqbjfchpfyfu.supabase.co/storage/v1/object/sign/christmas/photos/08.jpg?token=eyJraWQiOiIwOTFiY2NlNS0wNjZjLTRkOWYtYTM4Ni03NDc2Zjc5ZTQ4ZWYiLCJhbGciOiJFUzI1NiJ9.eyJ1cmwiOiJjaHJpc3RtYXMvcGhvdG9zLzA4LmpwZyIsInNjb3BlIjoiZG93bmxvYWQiLCJpYXQiOjE3OTc5MjEwMTksImV4cCI6MTgwNTY5NzAxOX0.0VFZC_H5Jgf7yC7LIetRmy_ujkjyjFP5liRFzww5RthPdIIkSEJVZ5XuFoYE2EdguxLNNTFNo4YQjaDAZl32wg',
    'p5-2': 'https://ectavmfbtqbjfchpfyfu.supabase.co/storage/v1/object/sign/christmas/photos/10.jpg?token=eyJraWQiOiIwOTFiY2NlNS0wNjZjLTRkOWYtYTM4Ni03NDc2Zjc5ZTQ4ZWYiLCJhbGciOiJFUzI1NiJ9.eyJ1cmwiOiJjaHJpc3RtYXMvcGhvdG9zLzEwLmpwZyIsInNjb3BlIjoiZG93bmxvYWQiLCJpYXQiOjE3OTc5MjEwMTksImV4cCI6MTgwNTY5NzAxOX0.QfRvL_SnfTt3XYddpFKJ3AEKd_A4eaEs2LmhyjaES1mg7M9JVYhY980TvEIjKldXoZxmUS4OFgwqHHEaQUaDkg'
};

document.querySelectorAll('img[data-photo]').forEach(img => {
    const key = img.dataset.photo;
    if (PHOTO_URLS[key]) {
        img.src = PHOTO_URLS[key];
    }
    img.addEventListener('error', () => {
        img.style.background = '#e8e0d5';
        img.alt = '照片暫時無法載入（可能已過期）';
    }, { once: true });
});

function applyWatermarks() {
    if (typeof PHOTO_URLS === 'undefined') return;

    document.querySelectorAll('[data-watermark]').forEach((el) => {
        const key = el.dataset.watermark;
        const url = PHOTO_URLS[key];
        if (!url) return;

        const target = el.querySelector('.watermark-layer') || el;
        target.style.setProperty('--watermark-url', `url("${url}")`);
    });
}

applyWatermarks();
document.addEventListener('DOMContentLoaded', applyWatermarks);
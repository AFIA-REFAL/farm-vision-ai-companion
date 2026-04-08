import { serve } from "https://deno.land/std@0.168.0/http/server.ts";

const corsHeaders = {
  'Access-Control-Allow-Origin': '*',
  'Access-Control-Allow-Headers': 'authorization, x-client-info, apikey, content-type',
};

serve(async (req) => {
  if (req.method === 'OPTIONS') {
    return new Response(null, { headers: corsHeaders });
  }

  try {
    const { image, language = 'en' } = await req.json();
    const LOVABLE_API_KEY = Deno.env.get('LOVABLE_API_KEY');
    
    if (!LOVABLE_API_KEY) {
      throw new Error('LOVABLE_API_KEY is not configured');
    }

    // Ensure image is a valid data URL; compress if too large
    let processedImage = image;
    if (typeof image === 'string' && image.startsWith('data:')) {
      // Validate data URL format
      const match = image.match(/^data:(image\/[a-zA-Z+]+);base64,(.+)$/);
      if (!match) {
        return new Response(JSON.stringify({ 
          error: 'INVALID_IMAGE_FORMAT',
          message: 'Invalid image format. Please upload a valid image file.'
        }), {
          status: 400,
          headers: { ...corsHeaders, 'Content-Type': 'application/json' },
        });
      }
      processedImage = image;
    }

    const analysisPrompt = {
      en: `You are a plant and agriculture expert. Analyze this image thoroughly.

This image may be:
- A real-world photo taken from a mobile camera (with varying lighting, angles, backgrounds, blur)
- An internet/dataset image
- A close-up of leaves, bark, fruit, flowers, or entire plants/trees

Your task:
1. Identify what plant, crop, tree, or vegetation is shown. Be as specific as possible.
2. Check for any visible diseases, infections, pest damage, nutrient deficiencies, or stress signs.
3. If the image quality is poor or the plant is hard to identify, still provide your BEST possible analysis. Never reject an image just because quality is low.
4. Only mark as invalid if the image contains absolutely NO plant, crop, tree, leaf, or vegetation content (e.g., it's a photo of a car, person, building with no plants).

Respond ONLY with valid JSON in this exact format:
{
  "isValidCrop": true,
  "plantName": "Name of the plant/crop/tree identified",
  "disease": "Disease name or 'Healthy' if no disease detected",
  "confidence": 70-99,
  "severity": "none/low/medium/high",
  "description": "Brief description of what you observe",
  "preventiveMeasures": ["measure1", "measure2", "measure3"],
  "treatments": ["treatment1", "treatment2", "treatment3"]
}

If the image contains NO plant/vegetation at all:
{"isValidCrop": false, "reason": "No plant or vegetation found in image"}`,

      hi: `आप एक पौधे और कृषि विशेषज्ञ हैं। इस छवि का पूरी तरह से विश्लेषण करें।

यह छवि हो सकती है:
- मोबाइल कैमरे से ली गई वास्तविक फोटो (विभिन्न रोशनी, कोण, पृष्ठभूमि के साथ)
- इंटरनेट/डेटासेट छवि
- पत्तियों, छाल, फल, फूल, या पूरे पौधों/पेड़ों का क्लोज-अप

आपका कार्य:
1. पहचानें कि कौन सा पौधा, फसल, पेड़, या वनस्पति दिखाई दे रही है।
2. किसी भी दिखाई देने वाली बीमारी, संक्रमण, कीट क्षति, पोषक तत्वों की कमी की जांच करें।
3. यदि छवि की गुणवत्ता खराब है, तो भी अपना सर्वोत्तम विश्लेषण दें। कभी भी छवि को अस्वीकार न करें।
4. केवल तभी अमान्य चिह्नित करें जब छवि में कोई पौधा, फसल, पेड़, पत्ती, या वनस्पति बिल्कुल न हो।

केवल इस प्रारूप में मान्य JSON से जवाब दें:
{
  "isValidCrop": true,
  "plantName": "पौधे/फसल/पेड़ का नाम",
  "disease": "रोग का नाम या 'स्वस्थ'",
  "confidence": 70-99,
  "severity": "कोई नहीं/कम/मध्यम/उच्च",
  "description": "आप क्या देखते हैं इसका संक्षिप्त विवरण",
  "preventiveMeasures": ["उपाय1", "उपाय2", "उपाय3"],
  "treatments": ["उपचार1", "उपचार2", "उपचार3"]
}

यदि छवि में कोई पौधा/वनस्पति नहीं है:
{"isValidCrop": false, "reason": "छवि में कोई पौधा या वनस्पति नहीं मिली"}`,

      te: `మీరు మొక్క మరియు వ్యవసాయ నిపుణులు. ఈ చిత్రాన్ని పూర్తిగా విశ్లేషించండి.

ఈ చిత్రం:
- మొబైల్ కెమెరా నుండి తీసిన నిజమైన ఫోటో కావచ్చు
- ఇంటర్నెట్/డేటాసెట్ చిత్రం కావచ్చు
- ఆకులు, పండ్లు, పువ్వులు లేదా మొత్తం మొక్కల/చెట్ల క్లోజ్-అప్ కావచ్చు

మీ పని:
1. ఏ మొక్క, పంట, చెట్టు లేదా వృక్షసంపద చూపబడిందో గుర్తించండి.
2. ఏవైనా వ్యాధులు, కీటక నష్టం, పోషక లోపాలను తనిఖీ చేయండి.
3. చిత్ర నాణ్యత తక్కువగా ఉన్నా, మీ ఉత్తమ విశ్లేషణ ఇవ్వండి. చిత్రాన్ని తిరస్కరించవద్దు.
4. చిత్రంలో మొక్క/వృక్షసంపద అస్సలు లేకపోతే మాత్రమే చెల్లదు అని గుర్తించండి.

ఈ ఫార్మాట్‌లో మాత్రమే JSON తో సమాధానం ఇవ్వండి:
{
  "isValidCrop": true,
  "plantName": "మొక్క/పంట/చెట్టు పేరు",
  "disease": "వ్యాధి పేరు లేదా 'ఆరోగ్యకరమైనది'",
  "confidence": 70-99,
  "severity": "ఏమీ లేదు/తక్కువ/మధ్యస్థ/అధిక",
  "description": "మీరు ఏమి గమనించారో సంక్షిప్త వివరణ",
  "preventiveMeasures": ["చర్య1", "చర్య2", "చర్య3"],
  "treatments": ["చికిత్స1", "చికిత్స2", "చికిత్స3"]
}

చిత్రంలో మొక్క/వృక్షసంపద లేకపోతే:
{"isValidCrop": false, "reason": "చిత్రంలో మొక్క లేదా వృక్షసంపద కనుగొనబడలేదు"}`
    };

    const prompt = analysisPrompt[language as keyof typeof analysisPrompt] || analysisPrompt.en;

    const response = await fetch('https://ai.gateway.lovable.dev/v1/chat/completions', {
      method: 'POST',
      headers: {
        'Authorization': `Bearer ${LOVABLE_API_KEY}`,
        'Content-Type': 'application/json',
      },
      body: JSON.stringify({
        model: 'google/gemini-2.5-flash',
        messages: [
          {
            role: 'user',
            content: [
              { type: 'text', text: prompt },
              { type: 'image_url', image_url: { url: processedImage } }
            ]
          }
        ],
      }),
    });

    if (!response.ok) {
      const errorText = await response.text();
      console.error('AI gateway error:', response.status, errorText);
      
      // If the image format is invalid, return a helpful message instead of crashing
      if (errorText.includes('Invalid image') || errorText.includes('data-url')) {
        return new Response(JSON.stringify({ 
          error: 'INVALID_IMAGE_FORMAT',
          message: 'Could not process the image. Please try a different image or take a new photo.'
        }), {
          status: 400,
          headers: { ...corsHeaders, 'Content-Type': 'application/json' },
        });
      }
      
      throw new Error('Failed to analyze image');
    }

    const data = await response.json();
    const content = data.choices[0].message.content;
    
    // Extract JSON from response
    const jsonMatch = content.match(/\{[\s\S]*\}/);
    if (!jsonMatch) {
      throw new Error('Invalid response format');
    }
    
    const result = JSON.parse(jsonMatch[0]);

    // Only reject if truly not a plant image
    if (result.isValidCrop === false) {
      return new Response(JSON.stringify({ 
        error: 'INVALID_CROP_IMAGE',
        message: result.reason || 'No plant or vegetation found in image. Please upload an image containing a plant, crop, or tree.'
      }), {
        status: 400,
        headers: { ...corsHeaders, 'Content-Type': 'application/json' },
      });
    }

    return new Response(JSON.stringify(result), {
      headers: { ...corsHeaders, 'Content-Type': 'application/json' },
    });
  } catch (error) {
    console.error('Crop detection error:', error);
    const errorMessage = error instanceof Error ? error.message : 'Unknown error';
    return new Response(JSON.stringify({ error: errorMessage }), {
      status: 500,
      headers: { ...corsHeaders, 'Content-Type': 'application/json' },
    });
  }
});

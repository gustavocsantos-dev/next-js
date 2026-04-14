import { NextRequest, NextResponse } from "next/server";
import { resolve } from "path";

let idSequence = 3
let planets = [
    {
        id:1,
        name:"Mercúrio",
        description:"Mercúrio é o menor e mais próximo planeta do Sol no Sistema Solar, completando uma órbita em apenas 88 dias terrestres. Sua superfície, similar à da Lua, é rochosa e coberta de crateras, com temperaturas que variam de a mais de . Possui um grande núcleo de ferro e é rico em minerais metálicos.",
        imageUrl:"https://upload.wikimedia.org/wikipedia/commons/thumb/4/4a/Mercury_in_true_color.jpg/960px-Mercury_in_true_color.jpg"

    },
    {
        id:2,
        name:"Vênus",
        description:"Vênus é o segundo planeta a partir do Sol e o mais quente do Sistema Solar, com temperaturas superficiais médias de cerca de. É um planeta rochoso, de tamanho e estrutura similares à Terra, mas com uma atmosfera densa de dióxido de carbono e nuvens de ácido sulfúrico que geram um efeito estufa extremo.",
        imageUrl:"https://upload.wikimedia.org/wikipedia/commons/thumb/b/b2/Venus_2_Approach_Image.jpg/960px-Venus_2_Approach_Image.jpg"
    }
]

export function GET(req: NextRequest){
    return NextResponse.json(planets)
}

export async function POST(req: NextRequest){
    const {name,description,imageUrl} = await req.json()

    const newPlanet = {
        id:idSequence++,
        name:name,
        description:description,
        imageUrl:imageUrl
    }

    planets.push(newPlanet)
    return NextResponse.json(newPlanet, {status:201})
}

export async function PUT(req: NextRequest) {
  const { id, name, description, imageUrl } = await req.json()

  const planetIndex = planets.findIndex(planet => planet.id === +id);
  if (planetIndex === -1) {
    return NextResponse.json({ error: 'Planeta não encontrado' }, { status: 404 });
  }

  if (name) planets[planetIndex].name = name;
  if (description) planets[planetIndex].description = description;
  if (imageUrl) planets[planetIndex].imageUrl = imageUrl;

  return NextResponse.json(planets[planetIndex]);
}

export async function DELETE(req: NextRequest) {
  const { id } = await req.json();

  const planetIndex = planets.findIndex(planet => planet.id === +id);
  if (planetIndex === -1) {
    return NextResponse.json({ error: 'Planeta não encontrado' }, { status: 404 });
  }

  const [deletedPlanet] = planets.splice(planetIndex, 1)

  return NextResponse.json({ deletedPlanet })
}

import { Request, Response } from "express";
import { AppError } from "../utils/AppError";
import { z } from "zod"

export class ProductsController {
    /**
     * index - GET para listar vários registros
     * show - GET para exibir um registor específico
     * create - POST para criar um registro
     * update - PUT para atualizar um registro
     * remove - DELETE para deletar um registro
     */

    index(request: Request, response: Response) {
        const {id, page, limit} = request.query
    
        response.send(`Página ${page} de ${limit}`)
    }

    crate(request: Request, response: Response) {

        const bodySchema = z.object({ 
            name: z
            .string({required_error: "Name is required"})
            .trim()
            .min(6, {message: "Name must be 6 or more caracters"}),
            price: z
            .number({required_error: "Price is required"})
            .positive({message: "Price must be positive"})
        })

        const { name, price } = bodySchema.parse(request.body)

        /*
        if(!name || !price) {
            throw new AppError("O nome do produto é obrigatório!")
        }

        if(name.length < 6) {
            throw new AppError("O nome do produto precisa ter pelo menos 6 caracteres")
        }

        if(!price) {
            throw new AppError("O preço do produto é obrigatório!")
        }

        if(price < 0) {
            throw new AppError("O preço do produto deve ser maior que 0")
        }
        */

        // throw new Error("Erro ao tentar criar produto")
        // throw new AppError("Erro ao tentar criar um produto!")

        response.status(201).json({name, price, user_id: request.user_id})
    }


}